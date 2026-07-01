#!/bin/bash
BACKUP_DIR="/opt/backups/linkops/$(date +%F_%H-%M)"
mkdir -p $BACKUP_DIR
docker exec linkops-db mongodump --username=admin --password=secret123 --authenticationDatabase=admin --db=linkops --out=/tmp/backup
docker cp linkops-db:/tmp/backup $BACKUP_DIR/mongodb
docker exec linkops-db rm -rf /tmp/backup
tar -czf $BACKUP_DIR/backup.tar.gz -C $BACKUP_DIR mongodb
rm -rf $BACKUP_DIR/mongodb
echo "✅ Backup saved to $BACKUP_DIR/backup.tar.gz" 