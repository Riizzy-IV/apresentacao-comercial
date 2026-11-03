#!/bin/bash
# Instala a Apresentação Balzani no Mac e libera a abertura.
# Vai dentro do .dmg, ao lado do app. Copia o app para Aplicativos sem a marca de "baixado da
# internet" (sem ela, o macOS Tahoe trava o app na abertura) e abre o app.

APP_NOME="Apresentacao Balzani.app"
ORIGEM="$(cd "$(dirname "$0")" && pwd)/$APP_NOME"
DESTINO="/Applications/$APP_NOME"

falha() {
  echo
  echo "------------------------------------------------------------------"
  echo " O macOS não deixou o Terminal alterar a pasta Aplicativos."
  echo
  echo " 1. Na janela de Ajustes que vai abrir, ative o \"Terminal\""
  echo "    em Privacidade e Segurança › Gerenciamento de Apps."
  echo " 2. Feche o Terminal (Cmd + Q)."
  echo " 3. Clique de novo duas vezes em \"Instalar no Mac\"."
  echo "------------------------------------------------------------------"
  open "x-apple.systempreferences:com.apple.preference.security?Privacy_AppBundles"
  exit 1
}

clear
echo "Apresentação Balzani · instalação no Mac"
echo
echo "Digite a senha do Mac quando pedir (ela não aparece enquanto você digita)."
echo

# fecha a versão aberta, se houver
killall -9 "Apresentacao Balzani" 2>/dev/null

if [ -d "$ORIGEM" ]; then
  echo "Copiando o app para Aplicativos..."
  if [ -d "$DESTINO" ]; then
    sudo rm -rf "$DESTINO" || falha
  fi
  # --noqtn: copia sem a marca de "baixado da internet"
  sudo ditto --noqtn "$ORIGEM" "$DESTINO" || falha
elif [ ! -d "$DESTINO" ]; then
  echo "Não encontrei o app. Abra o .dmg da apresentação e rode este arquivo de lá."
  exit 1
fi

# garante que não sobrou nenhuma marca (também libera uma instalação feita arrastando o app)
sudo xattr -cr "$DESTINO" 2>/dev/null || falha

echo
echo "Pronto! Abrindo a apresentação..."
open "$DESTINO"
sleep 2
exit 0
