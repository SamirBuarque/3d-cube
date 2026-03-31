# Cube 3D com Three.js

Projeto simples utilizando Three.js para renderizar uma cena 3D com um cubo interativo, iluminação e sombras reais.

## 📌 Funcionalidades

* Renderização de um cubo 3D
* Câmera em perspectiva
* Controle de câmera com mouse (rotação, zoom e pan)
* Iluminação com luz direcional e ambiente
* Sombras reais (shadow mapping)
* Cena responsiva ao redimensionamento da tela
* Rotação contínua do cubo

## 🛠️ Tecnologias
* JavaScript (ES Modules)
* Three.js
* Vite

## ▶️ Como rodar o projeto
1. Clonar o repositório
* **git clone git@github.com:SamirBuarque/3d-cube.git**
* **cd 3d-cube**
2. Instalar dependências
npm install
3. Rodar o projeto
npm run dev
4. Acessar no navegador

O Vite vai mostrar algo como:

http://localhost:5173
## 🎮 Controles
* Botão esquerdo: rotacionar câmera
* Scroll: zoom
* Botão direito: mover (pan)
## 💡 Estrutura da cena
* Cubo: objeto principal com material físico (MeshStandardMaterial)
* Plano (chão): recebe sombras
* Luz direcional: responsável pelas sombras
* Luz ambiente: iluminação base
* OrbitControls: interação com a câmera
## 🌑 Sombras

As sombras são configuradas com:

* renderer.shadowMap.enabled = true
* DirectionalLight.castShadow = true
* mesh.castShadow = true
* mesh.receiveShadow = true
## 📷 Resultado esperado
* Sombra projetada no chão
* Iluminação reagindo à rotação do cubo