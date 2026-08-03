#!/usr/bin/env sh

# start cron
set -e

# Create the log directory, if it doesn't exist
mkdir -p /var/log

# Load the cron job
crontab /etc/cron.d/laravel_cron

# Start the cron daemon
cron


# Run user scripts, if they exist
for f in /var/www/html/.fly/scripts/*.sh; do
    # Bail out this loop if any script exits with non-zero status code
    bash "$f" || break
done
chown -R www-data:www-data /var/www/html

if [ $# -gt 0 ]; then
    # If we passed a command, run it as root
    exec "$@"
else
    exec supervisord -c /etc/supervisor/supervisord.conf
fi
