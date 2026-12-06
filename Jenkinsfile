pipeline {
    agent any

    triggers {
        pollSCM('H/5 * * * *')
    }

    stages {
        stage('Lint') {
            steps {
                sh 'npm ci'
                sh 'npm run lint'
            }
        }

        stage('Build') {
            steps {
                sh 'docker build -t currency-compass:latest .'
            }
        }

        stage('Test') {
            steps {
                sh 'npm test'
            }
        }
    }
}