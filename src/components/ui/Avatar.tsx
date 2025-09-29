// Nome do arquivo: Avatar.tsx
// Caminho: /src/components/ui/Avatar.tsx
// O que o código faz: Avatar com placeholder e opções de tamanho
// Dependências externas: react

type Props = { 
  src?: string; 
  alt?: string; 
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export default function Avatar({ src, alt = 'avatar', size = 'md'}: Props) {
  const dimension = size === 'sm' ? 32 : size === 'lg' ? 64 : 48

  const commonStyle: React.CSSProperties = {
    borderRadius: '50%',
    width: dimension,
    height: dimension,
    objectFit: 'cover',
    display: 'inline-block',
  }

  return src ? (
    <img src={src} alt={alt} style={commonStyle} />
  ) : (
    <div style={{ ...commonStyle, background: 'var(--color-neutral-100)' }} aria-hidden />
  )
}
