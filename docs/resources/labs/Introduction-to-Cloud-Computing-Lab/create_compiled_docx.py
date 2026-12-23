#!/usr/bin/env python3
"""
Create a compiled DOCX file from all lab markdown files.
"""

from docx import Document
from docx.shared import Inches, Pt, Cm, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.style import WD_STYLE_TYPE
from docx.oxml.ns import qn
from docx.oxml import OxmlElement
import re
import os
import requests
from io import BytesIO
from PIL import Image

def create_document():
    doc = Document()
    
    # Set default font
    style = doc.styles['Normal']
    font = style.font
    font.name = 'Calibri'
    font.size = Pt(11)
    
    # Configure heading styles
    for level in range(1, 4):
        heading_style = doc.styles[f'Heading {level}']
        heading_style.font.name = 'Calibri'
        heading_style.font.color.rgb = RGBColor(0x1F, 0x3A, 0x5F)
        if level == 1:
            heading_style.font.size = Pt(24)
            heading_style.font.bold = True
        elif level == 2:
            heading_style.font.size = Pt(18)
            heading_style.font.bold = True
        elif level == 3:
            heading_style.font.size = Pt(14)
            heading_style.font.bold = True
    
    # Add a custom style for code blocks
    try:
        code_style = doc.styles.add_style('Code Block', WD_STYLE_TYPE.PARAGRAPH)
        code_style.font.name = 'Consolas'
        code_style.font.size = Pt(9)
        code_style.font.color.rgb = RGBColor(0x2D, 0x2D, 0x2D)
        code_style.paragraph_format.space_before = Pt(6)
        code_style.paragraph_format.space_after = Pt(6)
        code_style.paragraph_format.left_indent = Cm(1)
    except:
        pass
    
    # Add custom style for inline code
    try:
        inline_code_style = doc.styles.add_style('Inline Code', WD_STYLE_TYPE.CHARACTER)
        inline_code_style.font.name = 'Consolas'
        inline_code_style.font.size = Pt(10)
        inline_code_style.font.color.rgb = RGBColor(0xD6, 0x33, 0x84)
    except:
        pass
    
    return doc

def add_page_break(doc):
    doc.add_page_break()

def add_horizontal_rule(doc):
    p = doc.add_paragraph()
    pPr = p._p.get_or_add_pPr()
    pBdr = OxmlElement('w:pBdr')
    bottom = OxmlElement('w:bottom')
    bottom.set(qn('w:val'), 'single')
    bottom.set(qn('w:sz'), '12')
    bottom.set(qn('w:space'), '1')
    bottom.set(qn('w:color'), '1F3A5F')
    pBdr.append(bottom)
    pPr.append(pBdr)

# Image cache to avoid re-downloading
image_cache = {}

def download_and_add_image(doc, img_url, alt_text="", max_width=Inches(6.5)):
    """Download image from URL and add to document."""
    if img_url in image_cache:
        try:
            doc.add_picture(image_cache[img_url], width=max_width)
            if alt_text:
                p = doc.add_paragraph()
                p.alignment = WD_ALIGN_PARAGRAPH.CENTER
                run = p.add_run(f"Figure: {alt_text}")
                run.font.size = Pt(9)
                run.font.italic = True
                run.font.color.rgb = RGBColor(0x66, 0x66, 0x66)
            return True
        except Exception as e:
            pass  # Fall through to re-download
    
    try:
        # Download image
        headers = {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
            'Accept': 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
            'Accept-Language': 'en-US,en;q=0.9',
        }
        response = requests.get(img_url, headers=headers, timeout=30, allow_redirects=True)
        response.raise_for_status()
        
        # Check if we got an image
        content_type = response.headers.get('content-type', '')
        if not content_type.startswith('image/'):
            # Might be an HTML error page
            raise Exception(f"Not an image (content-type: {content_type})")
        
        # Save to cache
        img_data = BytesIO(response.content)
        image_cache[img_url] = img_data
        
        # Add to document
        doc.add_picture(img_data, width=max_width)
        
        if alt_text:
            p = doc.add_paragraph()
            p.alignment = WD_ALIGN_PARAGRAPH.CENTER
            run = p.add_run(f"Figure: {alt_text}")
            run.font.size = Pt(9)
            run.font.italic = True
            run.font.color.rgb = RGBColor(0x66, 0x66, 0x66)
        
        print(f"  [OK] Added image: {alt_text or img_url[:60]}")
        return True
        
    except Exception as e:
        err_msg = str(e).encode('ascii', 'replace').decode('ascii')
        print(f"  [FAIL] Failed to download/add image {img_url}: {err_msg}")
        # Add placeholder text instead
        p = doc.add_paragraph()
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        run = p.add_run(f"[Image: {alt_text or 'Screenshot'} - Could not load]")
        run.font.size = Pt(10)
        run.font.italic = True
        run.font.color.rgb = RGBColor(0x99, 0x99, 0x99)
        return False

def parse_markdown_to_docx(doc, markdown_text):
    """Parse markdown text and add to docx document."""
    lines = markdown_text.split('\n')
    i = 0
    in_code_block = False
    code_block_lines = []
    code_lang = ''
    in_table = False
    table_rows = []
    
    # Pre-process to find all img tags in the markdown
    # Join lines back to handle multi-line img tags
    full_text = '\n'.join(lines)
    
    # Split by img tags to process them separately
    # Pattern to match HTML img tags
    img_pattern = re.compile(r'<img\s+[^>]*src=["\']([^"\']+)["\'][^>]*>', re.IGNORECASE)
    
    # We'll process line by line but check for img tags
    while i < len(lines):
        line = lines[i]
        stripped = line.strip()
        
        # Check for img tags in this line (and potentially next lines)
        # Look ahead a few lines for multi-line img tags
        lookahead = '\n'.join(lines[i:min(i+5, len(lines))])
        img_matches = list(img_pattern.finditer(lookahead))
        
        if img_matches:
            # Process text before first image
            first_match_start = lookahead.index(img_matches[0].group(0))
            before_text = lookahead[:first_match_start].strip()
            if before_text:
                # Process as regular markdown
                for bl in before_text.split('\n'):
                    process_single_line(doc, bl, in_table, table_rows)
            
            # Process each image
            for match in img_matches:
                img_tag = match.group(0)
                src_match = re.search(r'src=["\']([^"\']+)["\']', img_tag, re.IGNORECASE)
                alt_match = re.search(r'alt=["\']([^"\']*)["\']', img_tag, re.IGNORECASE)
                
                if src_match:
                    img_url = src_match.group(1)
                    alt_text = alt_match.group(1) if alt_match else "Screenshot"
                    download_and_add_image(doc, img_url, alt_text)
            
            # Move index past the processed img tags
            last_match_end = lookahead.index(img_matches[-1].group(0)) + len(img_matches[-1].group(0))
            remaining = lookahead[last_match_end:]
            # Find how many lines we consumed
            consumed_lines = remaining.count('\n') + 1
            # Actually, let's just advance by the lines that contained the img tags
            # Find which line the last match ends in
            lines_consumed = lookahead[:last_match_end].count('\n')
            i += lines_consumed + 1
            
            # Process remaining text after last image
            if remaining.strip():
                for bl in remaining.split('\n'):
                    if bl.strip():
                        process_single_line(doc, bl, in_table, table_rows)
            continue
        
        # Handle code blocks
        if stripped.startswith('```'):
            if not in_code_block:
                in_code_block = True
                code_lang = stripped[3:].strip()
                code_block_lines = []
            else:
                in_code_block = False
                # Add code block to document
                if code_block_lines:
                    p = doc.add_paragraph()
                    p.style = 'Code Block' if 'Code Block' in [s.name for s in doc.styles] else doc.styles['Normal']
                    code_text = '\n'.join(code_block_lines)
                    run = p.add_run(code_text)
                    run.font.name = 'Consolas'
                    run.font.size = Pt(9)
                    run.font.color.rgb = RGBColor(0x2D, 0x2D, 0x2D)
                code_block_lines = []
                code_lang = ''
            i += 1
            continue
        
        if in_code_block:
            code_block_lines.append(line)
            i += 1
            continue
        
        # Handle headings
        if stripped.startswith('# '):
            doc.add_heading(stripped[2:], level=1)
        elif stripped.startswith('## '):
            doc.add_heading(stripped[3:], level=2)
        elif stripped.startswith('### '):
            doc.add_heading(stripped[4:], level=3)
        elif stripped.startswith('#### '):
            doc.add_heading(stripped[5:], level=4)
        # Handle horizontal rules
        elif stripped == '---' or stripped == '***':
            add_horizontal_rule(doc)
        else:
            # Check if line is part of a table
            if '|' in stripped and stripped.startswith('|') and stripped.endswith('|'):
                if not in_table:
                    in_table = True
                    table_rows = []
                table_rows.append(stripped)
            else:
                if in_table:
                    # Process the table
                    if table_rows:
                        create_table_from_markdown(doc, table_rows)
                    in_table = False
                    table_rows = []
                
                # Process regular paragraph
                if stripped:
                    p = doc.add_paragraph()
                    # Parse inline formatting
                    parse_inline_formatting(p, stripped)
        
        i += 1
    
    # Handle any remaining table
    if in_table and table_rows:
        create_table_from_markdown(doc, table_rows)
    
    # Handle any remaining code block
    if in_code_block and code_block_lines:
        p = doc.add_paragraph()
        p.style = 'Code Block' if 'Code Block' in [s.name for s in doc.styles] else doc.styles['Normal']
        code_text = '\n'.join(code_block_lines)
        run = p.add_run(code_text)
        run.font.name = 'Consolas'
        run.font.size = Pt(9)
        run.font.color.rgb = RGBColor(0x2D, 0x2D, 0x2D)


def process_single_line(doc, line, in_table, table_rows):
    """Process a single line of markdown."""
    stripped = line.strip()
    
    if stripped.startswith('# '):
        doc.add_heading(stripped[2:], level=1)
    elif stripped.startswith('## '):
        doc.add_heading(stripped[3:], level=2)
    elif stripped.startswith('### '):
        doc.add_heading(stripped[4:], level=3)
    elif stripped.startswith('#### '):
        doc.add_heading(stripped[5:], level=4)
    elif stripped == '---' or stripped == '***':
        add_horizontal_rule(doc)
    elif '|' in stripped and stripped.startswith('|') and stripped.endswith('|'):
        if not in_table:
            # This won't work perfectly since we can't pass back state
            pass
        table_rows.append(stripped)
    elif stripped:
        p = doc.add_paragraph()
        parse_inline_formatting(p, stripped)

def parse_inline_formatting(paragraph, text):
    """Parse markdown inline formatting (bold, italic, code) and add to paragraph."""
    # Pattern to match **bold**, *italic*, `code`
    # We'll use a simple approach: split by these patterns
    
    # First, handle code blocks `code`
    parts = re.split(r'(`[^`]+`)', text)
    
    for part in parts:
        if part.startswith('`') and part.endswith('`') and len(part) > 2:
            run = paragraph.add_run(part[1:-1])
            run.font.name = 'Consolas'
            run.font.size = Pt(10)
            run.font.color.rgb = RGBColor(0xD6, 0x33, 0x84)
        else:
            # Now handle bold and italic in the remaining text
            bold_parts = re.split(r'(\*\*[^*]+\*\*)', part)
            for bp in bold_parts:
                if bp.startswith('**') and bp.endswith('**') and len(bp) > 4:
                    run = paragraph.add_run(bp[2:-2])
                    run.bold = True
                else:
                    italic_parts = re.split(r'(\*[^*]+\*)', bp)
                    for ip in italic_parts:
                        if ip.startswith('*') and ip.endswith('*') and len(ip) > 2:
                            run = paragraph.add_run(ip[1:-1])
                            run.italic = True
                        else:
                            paragraph.add_run(ip)

def create_table_from_markdown(doc, rows):
    """Create a table from markdown table rows."""
    if not rows:
        return
    
    # Parse header row
    header_cells = [cell.strip() for cell in rows[0].split('|')[1:-1]]
    
    # Check if second row is separator
    data_start = 1
    if len(rows) > 1 and all(c.strip() in ('---', ':-:', '--:', ':--', '---') for c in rows[1].split('|')[1:-1]):
        data_start = 2
    
    # Create table
    table = doc.add_table(rows=1 + len(rows) - data_start, cols=len(header_cells))
    table.style = 'Table Grid'
    
    # Add header
    for j, cell_text in enumerate(header_cells):
        cell = table.rows[0].cells[j]
        cell.text = cell_text
        for paragraph in cell.paragraphs:
            for run in paragraph.runs:
                run.bold = True
                run.font.size = Pt(9)
    
    # Add data rows
    for i in range(data_start, len(rows)):
        cells = [cell.strip() for cell in rows[i].split('|')[1:-1]]
        if len(cells) == len(header_cells):
            for j, cell_text in enumerate(cells):
                cell = table.rows[i - data_start + 1].cells[j]
                cell.text = cell_text
                for paragraph in cell.paragraphs:
                    for run in paragraph.runs:
                        run.font.size = Pt(9)

def process_lab_file(doc, filepath, lab_number):
    """Process a single lab markdown file and add to document."""
    # Try different encodings
    for encoding in ['utf-16-le', 'utf-16', 'utf-8', 'utf-8-sig']:
        try:
            with open(filepath, 'r', encoding=encoding) as f:
                content = f.read()
            break
        except UnicodeDecodeError:
            continue
    else:
        # If all fail, try reading as binary and decode with replace
        with open(filepath, 'rb') as f:
            content = f.read().decode('utf-8', errors='replace')
    
    # Add lab number as heading if not already present
    if not content.strip().startswith('#'):
        doc.add_heading(f'Lab {lab_number}', level=1)
    
    parse_markdown_to_docx(doc, content)

def main():
    base_dir = r'D:\CSIT\8th Sem\Cloud_Computing\Introduction-to-Cloud-Computing-Lab'
    output_path = os.path.join(base_dir, 'Cloud_Computing_Lab_Compiled_With_Images.docx')
    
    doc = create_document()
    
    # Title page
    title = doc.add_heading('Introduction to Cloud Computing Lab', level=0)
    title.alignment = WD_ALIGN_PARAGRAPH.CENTER
    for run in title.runs:
        run.font.size = Pt(36)
        run.font.color.rgb = RGBColor(0x1F, 0x3A, 0x5F)
    
    subtitle = doc.add_paragraph()
    subtitle.alignment = WD_ALIGN_PARAGRAPH.CENTER
    run = subtitle.add_run('Compiled Lab Manual\nAll 12 Labs')
    run.font.size = Pt(18)
    run.font.color.rgb = RGBColor(0x4A, 0x6F, 0x8C)
    
    doc.add_paragraph()
    doc.add_paragraph()
    
    info = doc.add_paragraph()
    info.alignment = WD_ALIGN_PARAGRAPH.CENTER
    run = info.add_run('CSIT 8th Semester\nCloud Computing Course\nIntroduction to Cloud Computing Lab')
    run.font.size = Pt(14)
    run.font.color.rgb = RGBColor(0x66, 0x66, 0x66)
    
    add_page_break(doc)
    
    # Table of Contents
    doc.add_heading('Table of Contents', level=1)
    toc_items = [
        ('Lab 1', 'Introduction to AWS Cloud and Account Setup'),
        ('Lab 2', 'Exploring Cloud Service Models (IaaS, PaaS, SaaS)'),
        ('Lab 3', 'Cloud Storage Services (S3, EBS)'),
        ('Lab 4', 'Cloud Computing Architecture - Public, Private, and Hybrid Cloud'),
        ('Lab 5', 'Cloud Virtualization - EC2 Instance Types and Hypervisor Exploration'),
        ('Lab 6', 'Load Balancing and Auto Scaling'),
        ('Lab 7', 'MapReduce Programming with Amazon Elastic MapReduce'),
        ('Lab 8', 'Cloud Security - IAM, Encryption, and Security Groups'),
        ('Lab 9', 'Serverless Computing with AWS Lambda'),
        ('Lab 10', 'Web Services and Application Deployment'),
        ('Lab 11', 'Database as a Service - Amazon RDS and DynamoDB'),
        ('Lab 12', 'Infrastructure as Code with AWS CloudFormation'),
    ]
    
    for lab_num, title_text in toc_items:
        p = doc.add_paragraph()
        run = p.add_run(f'{lab_num}: ')
        run.bold = True
        run.font.size = Pt(12)
        run = p.add_run(title_text)
        run.font.size = Pt(12)
    
    add_page_break(doc)
    
    # Syllabus Mapping
    doc.add_heading('Syllabus to Lab Mapping', level=1)
    
    # Create mapping table
    table = doc.add_table(rows=13, cols=3)
    table.style = 'Table Grid'
    
    headers = ['Lab', 'Title', 'Syllabus Unit']
    for i, header in enumerate(headers):
        cell = table.rows[0].cells[i]
        cell.text = header
        for paragraph in cell.paragraphs:
            for run in paragraph.runs:
                run.bold = True
                run.font.size = Pt(10)
    
    mapping_data = [
        ['1', 'AWS Account Setup & Console Exploration', 'Unit 1: Introduction to Cloud Computing'],
        ['2', 'Cloud Service Models (IaaS, PaaS, SaaS)', 'Unit 1 & Unit 2: Architecture'],
        ['3', 'Cloud Storage (S3, EBS)', 'Unit 1: Cloud Storage'],
        ['4', 'Cloud Architecture (VPC, Public/Private/Hybrid)', 'Unit 2: Cloud Computing Architecture'],
        ['5', 'Virtualization (EC2, Hypervisors, Nitro)', 'Unit 3: Cloud Virtualization Technology'],
        ['6', 'Load Balancing & Auto Scaling', 'Unit 3: Load Balancing, Infrastructure Requirements'],
        ['7', 'MapReduce with Amazon EMR', 'Unit 4: Cloud Programming Models'],
        ['8', 'Cloud Security (IAM, KMS, Monitoring)', 'Unit 5: Cloud Security'],
        ['9', 'Serverless Computing (Lambda)', 'Unit 4: Task Programming & Unit 6: Applications'],
        ['10', 'Web Services & Application Deployment', 'Unit 6: Web Services, AppEngine, Platforms'],
        ['11', 'Database as a Service (RDS, DynamoDB)', 'Unit 6: Cloud Applications'],
        ['12', 'Infrastructure as Code (CloudFormation)', 'Unit 2: SOA Design & Unit 1: Cloud Adoption'],
    ]
    
    for row_idx, row_data in enumerate(mapping_data, 1):
        for col_idx, cell_data in enumerate(row_data):
            cell = table.rows[row_idx].cells[col_idx]
            cell.text = cell_data
            for paragraph in cell.paragraphs:
                for run in paragraph.runs:
                    run.font.size = Pt(10)
    
    add_page_break(doc)
    
    # Important Recommendations
    doc.add_heading('Important Recommendations', level=1)
    recommendations = [
        'Always terminate/delete resources after each lab to avoid unexpected AWS charges',
        'Monitor the AWS Billing Dashboard regularly',
        'Use Free Tier eligible resources wherever possible',
        'Screenshots should be captured at every step marked as [Mandatory]',
        'Replace placeholder values (your-name, your-roll-number) with your actual details',
        'Keep your key pairs (.pem files) secure and never commit them to version control',
        'Enable MFA on your root AWS account',
        'Use IAM users with least privilege instead of root credentials',
    ]
    
    for rec in recommendations:
        p = doc.add_paragraph(style='List Bullet')
        run = p.add_run(rec)
        run.font.size = Pt(11)
    
    add_page_break(doc)
    
    # Process each lab file
    lab_files = [
        ('Lab 01 - Introduction to AWS Cloud and Account Setup.md', 1),
        ('Lab 02 - Exploring Cloud Service Models (IaaS, PaaS, SaaS).md', 2),
        ('Lab 03 - Cloud Storage Services.md', 3),
        ('Lab 04 - Cloud Computing Architecture - Public, Private, and Hybrid Cloud.md', 4),
        ('Lab 05 - Cloud Virtualization - EC2 Instance Types and Hypervisor Exploration.md', 5),
        ('Lab 06 - Load Balancing and Auto Scaling.md', 6),
        ('Lab 07 - MapReduce Programming with Amazon Elastic MapReduce.md', 7),
        ('Lab 08 - Cloud Security - IAM, Encryption, and Security Groups.md', 8),
        ('Lab 09 - Serverless Computing with AWS Lambda.md', 9),
        ('Lab 10 - Web Services and Application Deployment.md', 10),
        ('Lab 11 - Database as a Service - Amazon RDS and DynamoDB.md', 11),
        ('Lab 12 - Infrastructure as Code with AWS CloudFormation.md', 12),
    ]
    
    for filename, lab_num in lab_files:
        filepath = os.path.join(base_dir, filename)
        if os.path.exists(filepath):
            print(f"Processing {filename}...")
            if lab_num > 1:
                add_page_break(doc)
            process_lab_file(doc, filepath, lab_num)
        else:
            print(f"Warning: {filename} not found")
    
    # Save document
    doc.save(output_path)
    print(f"\nDocument saved to: {output_path}")

if __name__ == '__main__':
    main()