# Credentials Folder


## Overview

This folder **MUST** contain essential tutorials, credentials, and information for the CTO or other authorized members of the 
company to securely access various components of the application. Please follow the instructions carefully to ensure 
proper access and management of the infrastructure. The `GitHub Master` or the `Technical Writer` are responsible for keeping this section 
up to date with the latest information.

## Contents

# SSH into Cloud Server

1. **Create a directory on your machine and put the "Javascript-deploy-key.pem" file in that directory.**
    - Find the file attached here.
    - Make sure you have a terminal opened up in the directory with the key in it, with the commands below to help if you would like.
        ```
        mkdir ~/.ssh/ && cd ~/.ssh/
        ```
2. **(Optional) Ensure your public key is not visible:**
   - Please put this command in if you want some more security:
        ```
        chmod 400 "Javascript-deploy-key.pem"
        ``` 
3. **SSH into the EC2 instance:**
    - Please then run this command and follow the prompt:
      
        ```
        ssh -i "Javascript-deploy-key.pem" ubuntu@ec2-3-19-69-134.us-east-2.compute.amazonaws.com
        ```

# Enter the Database

** Databse credentials **
- username: admin01
- password: BdA9zRdjOWlkKNoBLILJ

** Endpoint **
```
team01-database.cr8ugwye8520.us-east-2.rds.amazonaws.com
```
1. **Use MySql to enter the mysql-server set up on our backend**
    - Enter in this command:
        ```
        mysql -h team01-database.cr8ugwye8520.us-east-2.rds.amazonaws.com -u admin01 -p
        ```
    - Type the password when prompted


- **API Keys and Secret Management**
  - Instructions on how to securely store, retrieve, and rotate API keys and other sensitive secrets.
  - Includes guidance on using vaults or environment variables for enhanced security.


## Security Guidelines

- **Access Control**
  - Ensure that only authorized personnel have access to the credentials in this folder.
  - Regularly review and update access permissions to maintain security.

- **Key Rotation**
  - Follow the recommended practices for rotating SSH keys, API keys, and other sensitive credentials.
  - Update the documentation in this folder whenever changes are made.

- **Incident Reporting**
  - Report any suspicious activity or potential security breaches immediately.
  - Follow the company's incident response procedures as outlined in the security policy.

## Contact Information

If you encounter any issues or require additional access, please contact the CTO or the designated team member 
responsible for cloud instance management. Ensure all communications are secure and adhere to the team's security protocols.

--- 

**Credentials Folder:** 🎯 Target locked!. This folder is the vault that holds the keys to the 
kingdom—**do not** rename it, or you might open a portal to chaos! The CTO has a sixth sense for these things, 
and we’d hate to see what happens if this folder goes rogue. Stay tuned for more secrets when we hit Milestone 1! 🔐


---



