# STARTBTC - Módulo de Transacciones Bluetooth Offline

## 🎯 OBJETIVO
Implementar transacciones Bitcoin completamente offline via Bluetooth (BLE) para iOS y Android.

## 📡 ARQUITECTURA TÉCNICA
- **PSBT (BIP-174/370)**: Firmas locales sin internet.
- **BLE (Bluetooth Low Energy)**: Rango ~100m, bajo consumo.
- **Mesh Network**: Multi-hop routing (hasta 7 saltos) y Store-and-forward.

## 🔧 IMPLEMENTACIÓN (Resumen)
1. **Fase 1: PSBT Core (Rust)**: Gestión de transacciones parcialmente firmadas.
2. **Fase 2: Bluetooth Mesh Network (Rust)**: Protocolo de enrutamiento y caché de mensajes.
3. **Fase 3: BLE Bindings (Swift/Kotlin)**: Integración nativa con los sistemas operativos móviles.

## 🔐 SEGURIDAD
- Encriptación End-to-End (X25519 + AES-GCM).
- Zeroización de memoria.

---
*Este módulo es el diferenciador clave de btcstart para la resistencia a la censura.*
