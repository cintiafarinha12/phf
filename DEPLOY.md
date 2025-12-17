# Guia de Deploy no Render

## Pré-requisitos
- Conta no [Render.com](https://render.com)
- Repositório GitHub conectado

## Passo a Passo

### 1. No Render Dashboard
1. Clique em **New +** → **Web Service**
2. Selecione o repositório `cintiafarinha12/phf`
3. Configure com os seguintes parâmetros:

### 2. Configurações do Web Service

**Informações Básicas:**
- **Name:** `phstatic` (ou similar)
- **Environment:** `Node`
- **Region:** `Ohio` (ou sua preferência)
- **Branch:** `main`

**Build & Deploy:**
- **Build Command:**
```bash
npm install --legacy-peer-deps && npm run build
```

- **Start Command:** (deixe em branco - é um site estático)

**Environment:**
- Clique em **Add Environment Variable**
- Key: `NODE_ENV`
- Value: `production`

### 3. Publicar Diretório
- **Publish directory:** `dist`

### 4. Deploy
1. Clique em **Create Web Service**
2. O Render começará a fazer o build automaticamente
3. Quando terminar, você terá uma URL tipo: `https://phstatic.onrender.com`

## Redeploy Automático
Os deploys acontecem automaticamente quando você faz push para a branch `main`.

## Troubleshooting

Se tiver erro de dependências:
- Verifique se `package.json` está correto
- Use `--legacy-peer-deps` no build command (já incluído)

Se o site não carregar:
- Verifique se `dist/` foi gerado corretamente
- Confirme que o `render.yaml` está no repositório
