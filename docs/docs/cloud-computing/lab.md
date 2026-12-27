# Cloud Computing - Lab Resources

**Source:** `Introduction-to-Cloud-Computing-Lab` folder + `lab_data` folder

---

## Supplied lab handouts

| Lab | Topic | Instructions |
|---:|---|---|
| 1 | Account setup and identity | [Lab 01 handout](https://github.com/ronish-ghim/CSIT/blob/main/docs/resources/labs/Introduction-to-Cloud-Computing-Lab/Lab%2001%20-%20Introduction%20to%20AWS%20Cloud%20and%20Account%20Setup.md) |
| 2 | IaaS, PaaS and SaaS | [Lab 02 handout](https://github.com/ronish-ghim/CSIT/blob/main/docs/resources/labs/Introduction-to-Cloud-Computing-Lab/Lab%2002%20-%20Exploring%20Cloud%20Service%20Models%20%28IaaS%2C%20PaaS%2C%20SaaS%29.md) |
| 3 | Object storage | [Lab 03 handout](https://github.com/ronish-ghim/CSIT/blob/main/docs/resources/labs/Introduction-to-Cloud-Computing-Lab/Lab%2003%20-%20Cloud%20Storage%20Services.md) |
| 4 | Public, private and hybrid architecture | [Lab 04 handout](https://github.com/ronish-ghim/CSIT/blob/main/docs/resources/labs/Introduction-to-Cloud-Computing-Lab/Lab%2004%20-%20Cloud%20Computing%20Architecture%20-%20Public%2C%20Private%2C%20and%20Hybrid%20Cloud.md) |
| 5 | VMs and instance sizing | [Lab 05 handout](https://github.com/ronish-ghim/CSIT/blob/main/docs/resources/labs/Introduction-to-Cloud-Computing-Lab/Lab%2005%20-%20Cloud%20Virtualization%20-%20EC2%20Instance%20Types%20and%20Hypervisor%20Exploration.md) |
| 6 | Load balancing and autoscaling | [Lab 06 handout](https://github.com/ronish-ghim/CSIT/blob/main/docs/resources/labs/Introduction-to-Cloud-Computing-Lab/Lab%2006%20-%20Load%20Balancing%20and%20Auto%20Scaling.md) |
| 7 | MapReduce on EMR | [Lab 07 handout](https://github.com/ronish-ghim/CSIT/blob/main/docs/resources/labs/Introduction-to-Cloud-Computing-Lab/Lab%2007%20-%20MapReduce%20Programming%20with%20Amazon%20Elastic%20MapReduce.md) |
| 8 | IAM, encryption and security groups | [Lab 08 handout](https://github.com/ronish-ghim/CSIT/blob/main/docs/resources/labs/Introduction-to-Cloud-Computing-Lab/Lab%2008%20-%20Cloud%20Security%20-%20IAM%2C%20Encryption%2C%20and%20Security%20Groups.md) |
| 9 | Serverless functions | [Lab 09 handout](https://github.com/ronish-ghim/CSIT/blob/main/docs/resources/labs/Introduction-to-Cloud-Computing-Lab/Lab%2009%20-%20Serverless%20Computing%20with%20AWS%20Lambda.md) |
| 10 | Web services and application deployment | [Lab 10 handout](https://github.com/ronish-ghim/CSIT/blob/main/docs/resources/labs/Introduction-to-Cloud-Computing-Lab/Lab%2010%20-%20Web%20Services%20and%20Application%20Deployment.md) |
| 11 | Managed databases | [Lab 11 handout](https://github.com/ronish-ghim/CSIT/blob/main/docs/resources/labs/Introduction-to-Cloud-Computing-Lab/Lab%2011%20-%20Database%20as%20a%20Service%20-%20Amazon%20RDS%20and%20DynamoDB.md) |
| 12 | Infrastructure as code | [Lab 12 handout](https://github.com/ronish-ghim/CSIT/blob/main/docs/resources/labs/Introduction-to-Cloud-Computing-Lab/Lab%2012%20-%20Infrastructure%20as%20Code%20with%20AWS%20CloudFormation.md) |

The exercises below provide additional practice. Use an instructor-authorized lab account and confirm which services, regions and costs your account permits before provisioning resources.

## Lab 1: AWS account and IAM

Use the instructor’s access method and an isolated lab account. For administrative human access, prefer the account’s federated sign-in or approved roles with temporary credentials and MFA. Keep everyday users separate from root or break-glass access.

Choose one narrow exercise permission, such as reading objects in a specific lab prefix, and verify both a permitted read and a denied out-of-scope operation. For a VM or function, attach a scoped workload role through the platform.

```bash
# Run after signing in through the approved lab access method.
aws sts get-caller-identity
```

Check that the account and role shown match the lab before proceeding.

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
   - Type: instructor-approved small instance type
   - If using SSH, generate a lab-specific key pair and protect the private key.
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

For a public website exercise, use an isolated bucket and sample HTML only. An S3 website endpoint is an HTTP website origin and requires deliberate public read access for objects. Follow the instructor’s public-access setup when that endpoint is the learning goal.

For an HTTPS design with a private bucket, use a CloudFront distribution with an S3 REST origin and origin access control.

```bash
# Set BUCKET to your lab bucket name and prepare these two sample files.
aws s3 website "s3://$BUCKET" --index-document index.html --error-document error.html
aws s3 sync ./website "s3://$BUCKET"
```

Verify the intended page can be retrieved and that unrelated objects and write operations remain inaccessible. An authorization error at a public website endpoint may mean its bucket policy or effective public access settings block the read. Resolve it according to the approved lab design.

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
   - Class: an instructor-approved small DB instance class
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

## Practice by syllabus unit

| Unit | Practical task | Evidence to collect |
|---|---|---|
| 1 | Compare object storage with storage attached to a VM | Demonstrate object retrieval and explain why the interfaces differ |
| 2 | Draw a service and deployment architecture before provisioning | Trace client and management paths and mark trust boundaries |
| 3 | Compare two instance sizes and trace balancing under a target failure | Record health status, target capacity, and request success |
| 4 | Run and verify a word-count or aggregation job | Record mapper output, grouped keys, reducer output, and an efficiency calculation |
| 5 | Grant a scoped role and generate an observable denied operation | Record identity, policy, and audit evidence |
| 6 | Deploy a small HTTP application or diagram a parameter sweep | Capture endpoint tests or a scheduling trace and estimate cost or runtime |

### Worked check for the MapReduce lab

Use the supplied mapper and reducer from [Lab 07 handout](https://github.com/ronish-ghim/CSIT/blob/main/docs/resources/labs/Introduction-to-Cloud-Computing-Lab/Lab%2007%20-%20MapReduce%20Programming%20with%20Amazon%20Elastic%20MapReduce.md) or run them locally before provisioning EMR. Hadoop groups equal keys before calling the reducer. The local sort supplies that property for the small fixture below.

```bash
printf 'cloud task cloud\nTask map\n' | python3 mapper.py | sort | python3 reducer.py
```

Expected output has three lines: cloud with 2, map with 1, and task with 2. This checks the mapper’s case normalization, repeated occurrences across lines, and the reducer’s final flush. On a cluster, compare the combined part files with the local result. Record worker count, elapsed time and known differences in configuration if comparing efficiency.

### Prepare for a practical assessment

Explain the service model, draw the architecture, complete the procedure, and record evidence of success. Test a plausible failure, such as a blocked security rule, an unhealthy target or an invalid object path, and explain the observable result. Before ending a lab, verify which resources the exercise created and remove them if the instructor’s retention rules allow it.

Some resources can incur charges while idle. The exercises use sample resources and do not prescribe an official exam weighting.

## Related

- [Unit 1: Introduction](/cloud-computing/unit-1)
- [Unit 2: Architecture](/cloud-computing/unit-2)
- [Unit 3: Virtualization](/cloud-computing/unit-3)
- [Unit 4: Programming Models](/cloud-computing/unit-4)
- [Unit 5: Security](/cloud-computing/unit-5)
- [Unit 6: Platforms](/cloud-computing/unit-6)