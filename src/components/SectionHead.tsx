import DecryptedText from './bits/DecryptedText';
interface Props { title: string; intro?: string; page?: boolean; children?: React.ReactNode }

/** Heading for a section, or for a whole page when `page` is set. */
const SectionHead: React.FC<Props> = ({ title, intro, page, children }) => {
  const Tag = page ? 'h1' : 'h2';
  return (
    <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <Tag className={page ? 'text-5xl md:text-7xl' : 'text-3xl sm:text-4xl lg:text-5xl'} aria-label={title}><DecryptedText text={title} /></Tag>
        {intro && <p className="mt-4 text-lg text-muted">{intro}</p>}
      </div>
      {children}
    </div>
  );
};

export default SectionHead;
