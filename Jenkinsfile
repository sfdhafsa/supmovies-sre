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

        stage('Web-client tests') {
            agent {
                docker {
                    image 'node:26.13.1-alpine3.24'
                    reuseNode true
                }
            }
            steps {
                dir('SUPCONTENT/web-client') {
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
                        docker build --target deployment -f docker/backend/Dockerfile \
                        -t ghcr.io/sfdhafsa/supmovies-backend:$COMMIT_SHA .
                    '''
                }
            }
        }
    
        stage('Build web-client image') {
            steps {
                dir('SUPCONTENT') {
                    sh '''
                        COMMIT_SHA=$(git rev-parse --short=12 HEAD)
                        docker build --target deployment -f docker/webclient/Dockerfile \
                        -t ghcr.io/sfdhafsa/supmovies-web-client:$COMMIT_SHA .
                    '''
                }
            }
        }

        stage('Push images') {
            steps {
                withCredentials([
                    usernamePassword(
                        credentialsId: 'ghcr-credentials',
                        usernameVariable: 'GHCR_USER',
                        passwordVariable: 'GHCR_TOKEN'
                    )
                ])
                {
                    sh '''
                        set +x
                        export DOCKER_CONFIG=$(mktemp -d)
                        trap 'rm -rf "$DOCKER_CONFIG"' EXIT

                        echo "$GHCR_TOKEN" | docker login ghcr.io \
                            --username "$GHCR_USER" --password-stdin

                        COMMIT_SHA=$(git rev-parse --short=12 HEAD)
                        docker push ghcr.io/sfdhafsa/supmovies-backend:$COMMIT_SHA
                        docker push ghcr.io/sfdhafsa/supmovies-web-client:$COMMIT_SHA
                    '''
                }
            }
        }
    }
}

