# Bingo da Mari!!! 🎉

Globo de bingo animado pra festa de 21 anos (23/12).

- Aperta **Girar!** (ou a barra de espaço) → o globo gira, chacoalha as bolinhas e solta uma no copinho.
- O número aparece grande, é marcado na cartela rosa e é falado em voz alta (dá pra desligar som/voz).
- Modo 75 bolas (B-I-N-G-O) ou 90 bolas.
- O jogo fica salvo no navegador: se recarregar a página, nada se perde.
- **desfazer** devolve a última bolinha; **jogo novo** zera tudo; **BINGO!** solta confete.
- **tela cheia** pra projetar na TV.

## Rodar no computador

```bash
npm install
npm run dev
```

## Publicar (GitHub + Vercel)

1. Crie um repositório vazio no GitHub (ex.: `bingo-da-mari`).
2. Nesta pasta:
   ```bash
   git init
   git add .
   git commit -m "Bingo da Mari"
   git branch -M main
   git remote add origin https://github.com/SEU-USUARIO/bingo-da-mari.git
   git push -u origin main
   ```
3. Em vercel.com → **Add New → Project** → importe o repositório.
   A Vercel detecta Vite sozinha (build `npm run build`, saída `dist`). É só clicar em **Deploy**.
