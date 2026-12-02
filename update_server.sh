#!/bin/bash
set -e

SERVER_IP="149.248.18.118"
SSH_KEY="$HOME/.ssh/id_rsa"
BLOG_DIR="$HOME/workplace/interpretapp-blog"
PORT=4000

echo "Building blog locally..."
cd "$BLOG_DIR"
npm install
npm run build

echo "Syncing build to server..."
rsync -az --delete -e "ssh -i $SSH_KEY -o StrictHostKeyChecking=no" \
  dist/ root@$SERVER_IP:~/interpretapp-blog/dist/

echo "Restarting the interpretapp-blog service (port $PORT)..."
ssh -i "$SSH_KEY" -o StrictHostKeyChecking=no root@$SERVER_IP "
  systemctl restart interpretapp-blog
  for i in \$(seq 1 20); do curl -fs -o /dev/null http://localhost:$PORT/blog/ && break; sleep 0.5; done
  if curl -fs -o /dev/null http://localhost:$PORT/blog/; then
    echo 'Blog deployed successfully on port $PORT'
  else
    echo 'ERROR: blog failed to start'
    journalctl -u interpretapp-blog -n 20 --no-pager
    exit 1
  fi
"

echo "Blog deployment complete."
