# Guía de Instalación de btcstart (startbtc)

Esta guía detalla los pasos necesarios para compilar y configurar el ecosistema btcstart desde el código fuente.

## Requisitos del Sistema
- **SO**: Linux (Ubuntu 22.04+), macOS (12+), Windows (vía WSL2)
- **RAM**: 4 GB (Mínimo), 8 GB+ (Recomendado)
- **Disco**: 10 GB para el binario, 500 GB+ para nodo completo de Bitcoin.

## Instalación de Dependencias (Ubuntu/Debian)
```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y build-essential pkg-config libssl-dev libsqlite3-dev git curl tor
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
source $HOME/.cargo/env
```

## Compilación
```bash
cd ~/Escritorio/btcstart
cargo build --release
cargo test --all
```

## Configuración de Red

### 1. Tor (Anonimato Total)
Configura `/etc/tor/torrc` con:
```text
SOCKSPort 9050
ControlPort 9051
CookieAuthentication 1
```

### 2. Bitcoin Core (Opcional, Testnet Recomendado)
El proyecto utiliza BDK y puede conectarse a nodos locales vía RPC o Electrum.

## Primeros Pasos
```bash
./target/release/btcstart init --name mi_wallet_anonima
./target/release/btcstart address --label "donaciones"
./target/release/btcstart sync
```

---
**⚠️ Aviso**: Este es software en estado Alfa. Úsalo bajo tu propio riesgo.
