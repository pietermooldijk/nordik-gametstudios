# Multi-Stage Production Dockerfile for Gamet Studios Nordik CMS v2 (Pure Rust + WARP Engine v3)
FROM rust:1.85-bookworm AS builder

WORKDIR /build
COPY warp-engine /build/warp-engine
COPY nordik-cms /build/nordik-cms

WORKDIR /build/nordik-cms
RUN cargo build --release --locked || cargo build --release

FROM debian:bookworm-slim AS runtime
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates curl \
    && rm -rf /var/lib/apt/lists/* \
    && useradd -r -s /usr/sbin/nologin nordik

WORKDIR /srv/nordik
COPY --from=builder /build/nordik-cms/target/release/nordik /usr/local/bin/nordik

RUN mkdir -p /srv/nordik/storage/snapshots /srv/nordik/storage/uploads /srv/nordik/data /srv/nordik/apps \
    && chown -R nordik:nordik /srv/nordik

USER nordik
EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD curl -fsS http://127.0.0.1:8080/api/v1/health || exit 1

ENTRYPOINT ["/usr/local/bin/nordik", "serve"]
CMD [ \
  "--bind", "0.0.0.0:8080", \
  "--db", "/srv/nordik/storage/.ht_warp_vault.sqlite", \
  "--key", "/srv/nordik/storage/.ht_master.key", \
  "--data", "/srv/nordik/data", \
  "--snapshots", "/srv/nordik/storage/snapshots", \
  "--apps", "/srv/nordik/apps", \
  "--uploads", "/srv/nordik/storage/uploads", \
  "--static", "/srv/nordik/public" \
]
