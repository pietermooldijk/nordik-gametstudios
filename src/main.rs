//! `nordik`: Einheitliches Server-Binary für Nordik CMS v2.0 auf Basis der WARP Engine v3.

use nordik_cms::{build_nordik_router, NordikState};
use std::net::SocketAddr;
use std::path::PathBuf;
use warp_crypto::MasterKey;
use warp_db::WarpDb;
use warp_http::HttpState;

fn arg(args: &[String], flag: &str) -> Option<String> {
    args.windows(2).find(|w| w[0] == flag).map(|w| w[1].clone())
}

#[tokio::main]
async fn main() {
    let args: Vec<String> = std::env::args().collect();
    let cmd = args.get(1).map(String::as_str).unwrap_or("help");

    if cmd != "serve" {
        println!("Gamet Studios Nordik CMS v{}", env!("CARGO_PKG_VERSION"));
        println!("Aufruf:");
        println!("  nordik serve [--bind 127.0.0.1:8080] [--db storage/.ht_warp_vault.sqlite] [--key storage/.ht_master.key] [--data data] [--snapshots storage/snapshots] [--apps apps] [--uploads storage/uploads] [--static .]");
        return;
    }

    let bind_addr: SocketAddr = arg(&args, "--bind")
        .unwrap_or_else(|| "127.0.0.1:8080".into())
        .parse()
        .expect("Ungültige --bind Adresse");
    let db_path = arg(&args, "--db")
        .map(PathBuf::from)
        .unwrap_or_else(|| PathBuf::from("storage/.ht_warp_vault.sqlite"));
    let key_path = arg(&args, "--key")
        .map(PathBuf::from)
        .unwrap_or_else(|| PathBuf::from("storage/.ht_master.key"));
    let data_dir = arg(&args, "--data")
        .map(PathBuf::from)
        .unwrap_or_else(|| PathBuf::from("data"));
    let snapshots_dir = arg(&args, "--snapshots")
        .map(PathBuf::from)
        .unwrap_or_else(|| PathBuf::from("storage/snapshots"));
    let apps_dir = arg(&args, "--apps")
        .map(PathBuf::from)
        .unwrap_or_else(|| PathBuf::from("apps"));
    let uploads_dir = arg(&args, "--uploads")
        .map(PathBuf::from)
        .unwrap_or_else(|| PathBuf::from("storage/uploads"));
    let static_root = arg(&args, "--static").map(PathBuf::from);

    let mk = MasterKey::load_or_create(&key_path).expect("Master-Key-Fehler");
    let db = WarpDb::open(&db_path, mk).expect("SQLite-Vault-Fehler");
    if let Ok(upgraded) = db.encrypt_plaintext_secrets() {
        if upgraded > 0 {
            println!("WARP Vault: {upgraded} sensible Einstellung(en) automatisch auf enc:v2: verschlüsselt.");
        }
    }
    let warp_state = HttpState::new(db, &apps_dir, &uploads_dir);
    let mut nordik_state = NordikState::new(warp_state, &data_dir, &snapshots_dir);
    nordik_state.warp.static_root = static_root.clone();
    nordik_cms::telemetry::spawn_background_sync(
        nordik_state.clone(),
        format!("http://{bind_addr}"),
    );
    nordik_cms::updater::spawn_auto_update_worker(nordik_state.clone());
    let router = build_nordik_router(nordik_state, static_root.as_deref());

    println!("Gamet Studios Nordik CMS v{} läuft auf http://{bind_addr}", env!("CARGO_PKG_VERSION"));
    let listener = tokio::net::TcpListener::bind(bind_addr)
        .await
        .expect("Port-Bind fehlgeschlagen");
    axum::serve(listener, router).await.expect("Server beendet");
}
