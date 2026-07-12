# Padrão de Layout — Rentatec

Este documento orienta a criação e atualização das páginas da Rentatec. O objetivo é manter consistência visual entre a página inicial, X-ERP, X-ERP Kanban e futuras páginas de produtos.

## 1. Direção visual

O padrão é editorial, minimalista e B2B:

- Tipografia grande e direta.
- Bastante espaço em branco.
- Azul vivo para destaques e conversão.
- Azul-marinho para seções institucionais de alto contraste.
- Cards leves, com bordas discretas e pouca sombra.
- Conteúdo organizado por problema, solução, aplicação e chamada para ação.
- Imagens reais do produto somente quando agregarem compreensão.

Evitar excesso de efeitos, gradientes, ilustrações genéricas, ícones decorativos e muitos estilos de card na mesma página.

## 2. Cores principais

| Uso | Cor | Valor |
| --- | --- | --- |
| Azul de ação | Azul vivo | `#086CE5` |
| Hover de ação | Azul escuro | `#075CC0` |
| Texto principal | Azul quase preto | `#101B2D` |
| Fundo suave | Azul muito claro | `#F3F7FC` |
| Fundo de CTA | Azul claro | `#EDF4FC` |
| Faixa institucional | Azul-marinho | `#07172F` |
| Texto secundário | Slate | `text-slate-500` ou `text-slate-600` |
| Bordas | Slate claro | `border-slate-200` |

### Contraste

- Em fundo azul vivo, usar texto branco ou `text-blue-50`.
- Em fundo azul-marinho, usar títulos brancos e textos `text-slate-300`.
- Não depender apenas da herança de cor em títulos. Em faixas escuras, aplicar `text-white` diretamente no `h2` e `h3`.
- Para seções críticas, o fundo azul-marinho pode ser reforçado com `style="background-color: #07172f"` para evitar interferência de regras globais.

## 3. Tipografia

A fonte principal é Inter.

### Título de hero

```html
class="text-5xl sm:text-6xl lg:text-[4.65rem]
       font-medium leading-[0.98] tracking-[-0.055em]
       text-[#101b2d]"
```

- Destacar uma parte curta com `text-[#086ce5]`.
- Preferir frases curtas em duas linhas.
- Evitar títulos inteiros em negrito pesado.

### Título de seção

```html
class="text-4xl md:text-5xl font-medium
       leading-[1.05] tracking-[-0.045em]
       text-[#101b2d]"
```

### Eyebrow

```html
class="text-xs font-black uppercase
       tracking-[0.2em] text-[#086ce5]"
```

### Texto de apoio

```html
class="text-sm leading-6 text-slate-500"
```

No hero, o texto de apoio pode usar `text-base leading-7 text-slate-600`.

## 4. Container e espaçamento

Container padrão:

```html
class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
```

Espaçamento vertical recomendado:

- Hero: `py-20 md:py-24 lg:py-28` depois da navegação.
- Seção principal: `py-24 md:py-28`.
- Seção editorial ampla: `py-24 md:py-32`.
- CTA final: wrapper com `py-16 md:py-20`.
- Distância entre título e conteúdo: normalmente `mt-12`.

## 5. Navegação

- Fundo branco, altura de aproximadamente 80px e posição fixa.
- Logo colorida da Rentatec à esquerda.
- Links discretos em `text-slate-600`.
- CTA azul à direita.
- “Soluções” deve abrir dropdown no desktop e submenu expansível no celular.
- O menu mobile deve ter alvos de toque confortáveis e CTA em largura total.

Componente de referência: `components/NavBar.vue`.

## 6. Estrutura recomendada de página de produto

1. Navegação.
2. Hero tipográfico com proposta de valor.
3. Três sinais ou benefícios rápidos.
4. Explicação do produto, com imagem real quando disponível.
5. Grade de módulos, resultados ou aplicações.
6. Seção de áreas atendidas ou casos de uso.
7. Faixa institucional azul-marinho.
8. Prova adicional ou diferenciais.
9. CTA azul amplo.
10. Rodapé.

## 7. Hero

Estrutura base:

```vue
<section class="bg-[#f3f7fc] pt-20">
  <div class="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-24 lg:px-8 lg:py-28">
    <div class="max-w-5xl">
      <p class="text-xs font-black uppercase tracking-[0.2em] text-[#086ce5]">
        Nome do produto
      </p>
      <h1 class="mt-7 text-5xl font-medium leading-[0.98] tracking-[-0.055em] text-[#101b2d] sm:text-6xl lg:text-[4.65rem]">
        Mensagem principal com <span class="text-[#086ce5]">destaque curto.</span>
      </h1>
      <p class="mt-7 max-w-2xl text-base leading-7 text-slate-600">
        Explicação objetiva do benefício.
      </p>
    </div>
  </div>
</section>
```

O CTA principal deve ficar visível na primeira dobra em desktop e mobile.

## 8. Cards

### Card neutro

```html
class="rounded-xl border border-slate-200 bg-white p-7"
```

### Card principal

```html
class="rounded-xl border border-[#086ce5]
       bg-[#086ce5] p-7 text-white"
```

Regras:

- Destacar apenas um card por grupo.
- Manter cards da mesma linha com alturas iguais.
- Usar `flex h-full flex-col` quando houver CTAs no rodapé.
- Evitar sombras fortes. Usar sombra apenas para destaque ou hover.
- Grades contínuas podem usar `gap-px`, fundo `bg-slate-200` e cards brancos internos.

## 9. Botões e CTAs

### Primário

```html
class="inline-flex items-center justify-center rounded-lg
       bg-[#086ce5] px-6 py-3.5 text-sm font-bold text-white
       transition hover:bg-[#075cc0]"
```

### Secundário

```html
class="inline-flex items-center justify-center px-5 py-3.5
       text-sm font-bold text-slate-700 hover:text-blue-700"
```

### CTA final

- Fundo externo `#EDF4FC`.
- Caixa interna azul `#086CE5`.
- Título branco grande.
- Botão branco com texto azul.
- Em mobile, conteúdo empilhado e botão em largura confortável.

## 10. Faixa institucional escura

```vue
<section
  class="bg-slate-950 py-24 text-white md:py-28"
  style="background-color: #07172f; color: #fff"
>
  <!-- título branco, texto slate-300 e divisores slate-500 -->
</section>
```

Essa seção deve criar ritmo e reforçar confiança, metodologia ou diferenciais. Evitar cards brancos dentro dela quando uma estrutura com divisores for suficiente.

## 11. Imagens e logos

- Usar prioritariamente imagens já existentes no projeto.
- Não inventar capturas de produto.
- Imagens de sistema devem ter borda clara, fundo branco e `object-top`.
- Logos de clientes devem ficar sobre fundo branco.
- Sempre incluir `alt` descritivo.
- A logo da navegação deve usar a versão colorida ou o tratamento azul definido em `NavBar.vue`.

## 12. Responsividade

Validar pelo menos:

- Desktop: `1186 × 698`.
- Mobile: `390 × 844`.

Checklist mobile:

- Sem rolagem horizontal.
- Título sem palavras cortadas.
- CTA principal visível e em largura total quando necessário.
- Menu mobile funcional.
- Cards empilhados com espaçamento consistente.
- Textos sem sobreposição.
- Imagens sem distorção.

## 13. Acessibilidade

- Manter foco visível em links, botões e menus.
- Usar elementos semânticos: `nav`, `main`, `section`, `article`, `button` e links reais.
- Botões de menu devem ter `aria-label` ou texto acessível.
- Dropdown deve funcionar com hover e `focus-within` no desktop.
- Não usar somente cor para comunicar estado.
- Garantir contraste mínimo adequado entre texto e fundo.

## 14. Checklist antes de concluir

- [ ] A página segue a hierarquia visual da home.
- [ ] O hero tem mensagem curta e CTA visível.
- [ ] Apenas um card por grupo recebe destaque azul.
- [ ] As seções escuras têm títulos brancos explícitos.
- [ ] Os cards alinhados possuem alturas equivalentes.
- [ ] Foram usados ativos reais do projeto.
- [ ] O dropdown de soluções continua funcional.
- [ ] Desktop e mobile foram verificados.
- [ ] Não há erros no console.
- [ ] `npm run build` foi executado com sucesso.

## 15. Arquivos de referência

- `components/NavBar.vue`: navegação, logo e dropdown.
- `components/Hero.vue`: hero da página inicial.
- `components/AboutUs.vue`: cards editoriais de soluções.
- `components/Services.vue`: faixa institucional escura.
- `components/Blog.vue`: CTA amplo.
- `pages/xerp-kanban.vue`: página de produto com aplicações e etapas.
- `pages/x-erp/index.vue`: página de produto com imagem e módulos.
- `assets/css/main.css`: regras globais.
- `design-qa.md`: registro de validação visual.
