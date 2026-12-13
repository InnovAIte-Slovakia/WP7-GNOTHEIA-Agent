# Generated/modified by AI opencode, used model litellm/glm-5.3
# gnotheia-agent — runtime image (static Angular bundle served by Apache httpd).
#
# The Angular build is NOT performed here: compile gnotheiaui/dist/app-portal-ui/
# first; this Dockerfile only packages that directory. For a local build run
#   (cd gnotheiaui && npm run build-portal:prod) && docker build --platform linux/amd64 -t gnotheia-agent:local .
#
# The runtime image contains no Node.js / npm code at all.
ARG HTTPD_IMAGE=httpd:2.4.65-alpine3.22
FROM ${HTTPD_IMAGE}

# Drop the stock "It works!" page; / is redirected to the UI by httpd.conf.
RUN rm -f /usr/local/apache2/htdocs/index.html

COPY docker/httpd.conf /usr/local/apache2/conf/httpd.conf
COPY docker/healthz    /usr/local/apache2/htdocs/healthz
COPY gnotheiaui/dist/app-portal-ui/ /usr/local/apache2/htdocs/gnotheia-agent/ui/

EXPOSE 8080

# www-data in the upstream httpd:alpine image (verified: `id www-data` → uid=82 gid=82).
# Numeric so that Kubernetes `runAsNonRoot: true` can be validated without `runAsUser`.
USER 82:82
