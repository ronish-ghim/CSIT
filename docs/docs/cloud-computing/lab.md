# Cloud Computing - Lab Resources

**Source:** `Introduction-to-Cloud-Computing-Lab` folder + `lab_data` folder

---

## Lab Overview

| Lab | Topic | Resources |
|-----|-------|-----------|
| **Lab 1** | AWS Account Setup & IAM | <a href="../Introduction-to-Cloud-Computing-Lab/Lab%2001%20-%20Introduction%20to%20AWS%20Cloud%20and%20Account%20Setup.md" target="_blank" rel="noreferrer">Lab 01 Instructions</a> |
| **Lab 2** | EC2 & Web Server Deployment | <a href="../Introduction-to-Cloud-Computing-Lab/Lab%2002%20-%20Exploring%20Cloud%20Service%20Models%20(IaaS,%20PaaS,%20SaaS).md" target="_blank" rel="noreferrer">Lab 02 Instructions</a> |
| **Lab 3** | S3 Static Website Hosting | <a href="../Introduction-to-Cloud-Computing-Lab/Lab%2003%20-%20Cloud%20Storage%20Services.md" target="_blank" rel="noreferrer">Lab 03 Instructions</a> |
| **Lab 4** | VPC & Networking | <a href="../Introduction-to-Cloud-Computing-Lab/Lab%2004%20-%20Cloud%20Computing%20Architecture%20-%20Public,%20Private,%20and%20Hybrid%20Cloud.md" target="_blank" rel="noreferrer">Lab 04 Instructions</a> |
| **Lab 5** | RDS & Database Connectivity | <a href="../Introduction-to-Cloud-Computing-Lab/Lab%2011%20-%20Database%20as%20a%20Service%20-%20Amazon%20RDS%20and%20DynamoDB.md" target="_blank" rel="noreferrer">Lab 11 Instructions</a> |
| **Lab 6** | Lambda & Serverless | <a href="../Introduction-to-Cloud-Computing-Lab/Lab%2009%20-%20Serverless%20Computing%20with%20AWS%20Lambda.md" target="_blank" rel="noreferrer">Lab 09 Instructions</a> |
| **Lab 7** | Auto Scaling & Load Balancing | <a href="../Introduction-to-Cloud-Computing-Lab/Lab%2006%20-%20Load%20Balancing%20and%20Auto%20Scaling.md" target="_blank" rel="noreferrer">Lab 06 Instructions</a> |
| **Lab 8** | CloudFormation / IaC | <a href="../Introduction-to-Cloud-Computing-Lab/Lab%2012%20-%20Infrastructure%20as%20Code%20with%20AWS%20CloudFormation.md" target="_blank" rel="noreferrer">Lab 12 Instructions</a> |
| **Lab 9** | Monitoring & Logging | <a href="../Introduction-to-Cloud-Computing-Lab/Lab%2013%20-%20Elasticity%20Load%20Balancing%20Monitoring.md" target="_blank" rel="noreferrer">Lab 13 Instructions</a> |
| **Lab 10** | Docker & Container Basics | <a href="../Introduction-to-Cloud-Computing-Lab/Lab%2010%20-%20Web%20Services%20and%20Application%20Deployment.md" target="_blank" rel="noreferrer">Lab 10 Instructions</a> |

---

## Lab 1: AWS Account & IAM

### Objectives
- Create AWS account (Free Tier)
- Set up MFA for root user
- Create IAM users, groups, roles
- Apply least privilege policies

### Steps
1. **Sign up** at aws.amazon.com (credit card required for verification)
2. **Enable MFA** for root: Console → Security Credentials → MFA
3. **Create Admin Group** with `AdministratorAccess` policy
4. **Create Developer User** in Admin group
5. **Create ReadOnly User** with `ReadOnlyAccess` policy
6. **Create S3FullAccess Role** for EC2 instances

### Verification
```bash
# Configure CLI
aws configure
# Test
aws iam list-users
aws sts get-caller-identity
```

---

## Lab 2: EC2 Web Server

### Objectives
- Launch EC2 instance (Amazon Linux 2023)
- Configure Security Group (HTTP, SSH)
- Install and configure Apache/Nginx
- Deploy simple HTML page

### Steps
1. **Launch Instance:**
   - AMI: Amazon Linux 2023
   - Type: t3.micro (Free Tier)
   - Key Pair: Create/download `.pem`
   - Security Group: Allow SSH (22) from My IP, HTTP (80) from 0.0.0.0/0
   - Storage: 8 GB gp3

2. **Connect & Deploy:**
```bash
ssh -i key.pem ec2-user@<public-ip>

# Install web server
sudo dnf update -y
sudo dnf install -y httpd
sudo systemctl start httpd
sudo systemctl enable httpd

# Deploy page
echo "<h1>Hello from EC2!</h1>" | sudo tee /var/www/html/index.html
```

3. **Test:** Open `http://<public-ip>` in browser

---

## Lab 3: S3 Static Website

### Objectives
- Create S3 bucket
- Enable static website hosting
- Configure bucket policy for public read
- Optional: CloudFront CDN + custom domain

### Steps
```bash
# Create bucket
aws s3 mb s3://my-static-site-<unique>

# Enable website hosting
aws s3 website s3://my-static-site-<unique> \
  --index-document index.html \
  --error-document error.html

# Upload files
aws s3 sync ./website s3://my-static-site-<unique>

# Bucket policy for public read
cat > policy.json << 'EOF'
{
  "Version": "2012-10-17",
  "Statement": [{
    "Sid": "PublicReadGetObject",
    "Effect": "Allow",
    "Principal": "*",
    "Action": "s3:GetObject",
    "Resource": "arn:aws:s3:::my-static-site-<unique>/*"
  }]
}
EOF
aws s3api put-bucket-policy --bucket my-static-site-<unique> --policy file://policy.json
```

### Access
- Website URL: `http://my-static-site-<unique>.s3-website-<region>.amazonaws.com`

---

## Lab 4: VPC Networking

### Objectives
- Create custom VPC with public/private subnets
- Configure Internet Gateway, NAT Gateway
- Set up Route Tables
- Launch instances in each subnet

### Architecture
```
VPC (10.0.0.0/16)
├── Public Subnet A (10.0.1.0/24) - AZ1
│   ├── IGW
│   ├── NAT Gateway
│   └── Bastion / ALB
├── Private Subnet A (10.0.11.0/24) - AZ1
│   └── App Servers / RDS
├── Public Subnet B (10.0.2.0/24) - AZ2
│   └── NAT Gateway
└── Private Subnet B (10.0.12.0/24) - AZ2
    └── App Servers / RDS
```

### Key Commands
```bash
# Create VPC
aws ec2 create-vpc --cidr-block 10.0.0.0/16

# Create subnets
aws ec2 create-subnet --vpc-id vpc-xxx --cidr-block 10.0.1.0/24 --availability-zone us-east-1a
aws ec2 create-subnet --vpc-id vpc-xxx --cidr-block 10.0.11.0/24 --availability-zone us-east-1a

# Internet Gateway
aws ec2 create-internet-gateway
aws ec2 attach-internet-gateway --internet-gateway-id igw-xxx --vpc-id vpc-xxx

# NAT Gateway (in public subnet)
aws ec2 create-nat-gateway --subnet-id subnet-public-a --allocation-id eipalloc-xxx

# Route tables
aws ec2 create-route --route-table-id rtb-xxx --destination-cidr-block 0.0.0.0/0 --gateway-id igw-xxx
aws ec2 create-route --route-table-id rtb-private --destination-cidr-block 0.0.0.0/0 --nat-gateway-id nat-xxx
```

---

## Lab 5: RDS Database

### Objectives
- Create RDS MySQL/PostgreSQL instance
- Configure Security Group (port 3306/5432 from app SG only)
- Connect from EC2 application
- Test read replica / Multi-AZ

### Steps
1. **Create DB Subnet Group** (private subnets only)
2. **Create Security Group** for RDS (allow 3306 from app SG)
3. **Launch RDS:**
   - Engine: MySQL 8.0 / PostgreSQL 15
   - Class: db.t3.micro (Free Tier)
   - Storage: 20 GB gp3
   - Multi-AZ: No (for lab)
   - Public Access: No
4. **Connect from EC2:**
```bash
mysql -h <rds-endpoint> -u admin -p
```

---

## Lab 6: Lambda Serverless

### Objectives
- Create Lambda function (Python/Node.js)
- Configure API Gateway trigger
- Test with curl/Postman
- View CloudWatch Logs

### Example: Python Function
```python
import json

def lambda_handler(event, context):
    # Handle API Gateway proxy event
    http_method = event.get('httpMethod', 'GET')
    path = event.get('path', '/')
    
    if path == '/hello' and http_method == 'GET':
        return {
            'statusCode': 200,
            'headers': {'Content-Type': 'application/json'},
            'body': json.dumps({'message': 'Hello from Lambda!'})
        }
    
    return {
        'statusCode': 404,
        'body': json.dumps({'error': 'Not Found'})
    }
```

### Deploy via Console
1. Create function → Author from scratch → Python 3.11
2. Add trigger → API Gateway → Create new API → REST API → Open
3. Test in console → Test tab → JSON test event
4. Get invoke URL from API Gateway

---

## Lab 7: Auto Scaling & Load Balancing

### Objectives
- Create Launch Template
- Create Auto Scaling Group
- Configure Application Load Balancer
- Set up Scaling Policies (Target Tracking)

### Steps
1. **Launch Template:** AMI, instance type, key, security group, user data (boot script)
2. **Target Group:** HTTP health check on `/health`
3. **ALB:** Internet-facing, listeners (80→target group)
4. **ASG:** Launch template, min/max/desired, VPC subnets (private), attach target group
5. **Scaling Policy:** Target tracking - CPU 50% or Request count per target

### User Data Example
```bash
#!/bin/bash
dnf update -y
dnf install -y httpd
systemctl start httpd
systemctl enable httpd
echo "<h1>Auto Scaled Instance</h1>" > /var/www/html/index.html
echo "OK" > /var/www/html/health
```

---

## Lab 8: CloudFormation (IaC)

### Template Structure
```yaml
AWSTemplateFormatVersion: '2010-09-09'
Description: 'Simple Web Stack'

Parameters:
  KeyName:
    Type: AWS::EC2::KeyPair::KeyName
  InstanceType:
    Type: String
    Default: t3.micro

Resources:
  WebServerSG:
    Type: AWS::EC2::SecurityGroup
    Properties:
      GroupDescription: Allow HTTP/SSH
      SecurityGroupIngress:
        - IpProtocol: tcp
          FromPort: 80
          ToPort: 80
          CidrIp: 0.0.0.0/0
        - IpProtocol: tcp
          FromPort: 22
          ToPort: 22
          CidrIp: 0.0.0.0/0

  WebServer:
    Type: AWS::EC2::Instance
    Properties:
      ImageId: ami-0c02fb55956c7d316  # Amazon Linux 2023
      InstanceType: !Ref InstanceType
      KeyName: !Ref KeyName
      SecurityGroups: [!Ref WebServerSG]
      UserData:
        Fn::Base64: |
          #!/bin/bash
          dnf update -y
          dnf install -y httpd
          systemctl start httpd
          systemctl enable httpd
          echo "<h1>CloudFormation Stack</h1>" > /var/www/html/index.html

Outputs:
  WebsiteURL:
    Value: !Sub 'http://${WebServer.PublicDnsName}'
    Description: Website URL
```

### Deploy
```bash
aws cloudformation create-stack \
  --stack-name web-stack \
  --template-body file://template.yaml \
  --parameters ParameterKey=KeyName,ParameterValue=my-key \
  --capabilities CAPABILITY_NAMED_IAM
```

---

## Lab 9: Monitoring (CloudWatch)

### Objectives
- Create custom metrics
- Set up alarms (CPU, disk, custom)
- Create dashboards
- Configure log groups/insights

### Key Metrics
| Resource | Key Metrics |
|----------|-------------|
| **EC2** | CPUUtilization, NetworkIn/Out, DiskReadOps/WriteOps, StatusCheckFailed |
| **RDS** | CPUUtilization, FreeableMemory, ReadLatency, WriteLatency, DatabaseConnections |
| **Lambda** | Invocations, Errors, Duration, Throttles, ConcurrentExecutions |
| **ALB** | RequestCount, TargetResponseTime, HTTPCode_Target_2XX/4XX/5XX, HealthyHostCount |

### Alarm Example
```bash
aws cloudwatch put-metric-alarm \
  --alarm-name HighCPU \
  --alarm-description "CPU > 80% for 5 min" \
  --metric-name CPUUtilization \
  --namespace AWS/EC2 \
  --statistic Average \
  --period 300 \
  --threshold 80 \
  --comparison-operator GreaterThanThreshold \
  --evaluation-periods 1 \
  --dimensions Name=InstanceId,Value=i-xxx \
  --alarm-actions arn:aws:sns:region:account:topic
```

---

## Lab 10: Docker Basics

### Objectives
- Install Docker
- Build custom image
- Run containers
- Push to ECR/Docker Hub
- Basic docker-compose

### Dockerfile Example
```text
FROM python:3.11-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 8000

CMD ["python", "app.py"]
```

### Commands
```bash
# Build
docker build -t myapp:v1 .

# Run
docker run -d -p 8000:8000 --name myapp myapp:v1

# Push to ECR
aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin <account>.dkr.ecr.us-east-1.amazonaws.com
docker tag myapp:v1 <account>.dkr.ecr.us-east-1.amazonaws.com/myapp:v1
docker push <account>.dkr.ecr.us-east-1.amazonaws.com/myapp:v1
```

---

## Practical Exam Preparation

### Common Lab Exam Tasks

| Task | Weight | Key Steps |
|------|--------|-----------|
| **VPC Setup** | 20% | Subnets, IGW, NAT, Route Tables, SGs |
| **EC2 + Web Server** | 15% | Launch, SG, User Data, Test |
| **S3 Static Site** | 10% | Bucket, Policy, Website Hosting |
| **RDS + Connect** | 15% | Subnet Group, SG, Client Test |
| **Lambda + API Gateway** | 15% | Function, Trigger, Test |
| **Auto Scaling + ALB** | 15% | Launch Template, TG, ASG, Policy |
| **CloudFormation** | 10% | Template, Deploy, Outputs |

### Tips
1. **Practice in Free Tier** - All labs work within Free Tier limits
2. **Clean up** - Delete resources after each lab to avoid charges
3. **Use CLI** - Faster for exams, script common tasks
4. **Know defaults** - Default VPC, default SG, Amazon Linux AMI
4. **Debugging** - CloudWatch Logs, Serial Console, SSH

---

## Download Lab Data

📁 [Lab Data Folder](https://github.com/ronish-ghim/CSIT/tree/main/docs/resources/labs/lab_data)
📁 [Lab Instructions](https://github.com/ronish-ghim/CSIT/tree/main/docs/resources/labs/Introduction-to-Cloud-Computing-Lab)

---

## Related

- [Unit 1: Introduction](/cloud-computing/unit-1)
- [Unit 2: Architecture](/cloud-computing/unit-2)
- [Unit 3: Virtualization](/cloud-computing/unit-3)
- [Unit 4: Programming Models](/cloud-computing/unit-4)
- [Unit 5: Security](/cloud-computing/unit-5)
- [Unit 6: Platforms](/cloud-computing/unit-6)