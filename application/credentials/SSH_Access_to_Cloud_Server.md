# SSH into server
## Initial Setup Instructions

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
    -Please then run this command:
        ```
        ssh -i "Javascript-deploy-key.pem" ubuntu@ec2-18-117-161-231.us-east-2.compute.amazonaws.com
        ```
    - Then just press enter once to skip the prompt.

