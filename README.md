# Mentor de Excelência

Aplicação web estática para a primeira experiência do **Mentor de Excelência**, um sistema pessoal de aprendizagem, organização acadêmica e desenvolvimento intelectual.

## Visualização rápida

Abra `index.html` diretamente no navegador ou sirva a pasta do projeto com um servidor estático.

```bash
python3 -m http.server 4173 --bind 127.0.0.1
```

Depois acesse:

```text
http://127.0.0.1:4173
```

## Prévia da interface

![Prévia do app Mentor de Excelência](docs/preview.svg)

## Fluxo implementado

1. O usuário informa as matérias, objetivos, provas, dificuldades, tempo diário e habilidades desejadas.
2. O app gera um plano inicial com diagnóstico, estratégia 20/80 e missão de 5 minutos.
3. A interface mantém o foco em clareza, velocidade e função, sem elementos decorativos desnecessários.

## Testes

```bash
node --test
```
