#!/bin/bash
# Baja los archivos oficiales de Minecraft que publica Mojang (github.com/Mojang/bedrock-samples) y los prepara para el motor.
# Son de Mojang: se usan para pintar el video, NO se suben al repositorio (build/ y MC_DIR quedan fuera de git).
set -e; cd "$(dirname "$0")/.."; export MC_DIR=${MC_DIR:-/home/user/mojang/bedrock-samples}
if [ ! -d "$MC_DIR/resource_pack/textures" ]; then mkdir -p "$(dirname "$MC_DIR")"; GIT_LFS_SKIP_SMUDGE=1 git clone -q --depth 1 --filter=blob:none --no-checkout https://github.com/Mojang/bedrock-samples "$MC_DIR"
 git -C "$MC_DIR" sparse-checkout set --no-cone /resource_pack/textures/ /resource_pack/models/ /resource_pack/sounds/; git -C "$MC_DIR" checkout -q HEAD; fi
${PY:-python3} scripts/empaqueta_mc.py
