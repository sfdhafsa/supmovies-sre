pipeline {
    agent any

    stages {
        stage('Backend tests') {
            agent {
                docker {
                    image 'node:26.13.1-alpine3.24'
                    reuseNode true
                }
            }
            steps {
                dir('SUPCONTENT/backend') {
                    sh 'npm ci'
                    sh 'npm test'
                }
            }
        }

        stage('Build backend image') {
            steps {
                dir('SUPCONTENT') {
                    sh '''
                        COMMIT_SHA=$(git rev-parse --short=12 HEAD)
                        docker build -f docker/backend/Dockerfile \
                        -t supmovies-backend:$COMMIT_SHA .
                    '''
                }
            }
        }
    }
}
