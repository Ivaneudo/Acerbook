import React from 'react';
import { Award, CornerRightDown, Crown } from 'lucide-react';
import { useLibrary } from '../../contexts/LibraryContext';
import { LibraryTab } from '../../types/book';
import {
  AuthorHighlightCard,
  AuthorName,
  BookCountPill,
  CardBottomRow,
  CardTopRow,
  CategoryLabel,
  HighlightSection,
  JumpIcon,
  RankBadge,
  SectionHeader,
  SectionHint,
  SectionTitle,
  SectionTitleGroup,
  TitleIcon,
  TopAuthorsGrid,
} from './TopAuthorsHighlight.styles';

const TAB_NAMES: Record<LibraryTab, string> = {
  acervo: 'Meu Acervo',
  lidos: 'Livros Lidos',
  para_ler: 'Para Ler',
  para_comprar: 'Lista de Compras',
};

export const TopAuthorsHighlight: React.FC = () => {
  const { topAuthors, activeTab, scrollToAuthor } = useLibrary();

  if (topAuthors.length === 0) {
    return null;
  }

  return (
    <HighlightSection aria-label="Top 3 autores com mais obras no setor">
      <SectionHeader>
        <SectionTitleGroup>
          <TitleIcon>
            <Award size={16} />
          </TitleIcon>
          <SectionTitle>Top 3 Autores — {TAB_NAMES[activeTab]}</SectionTitle>
        </SectionTitleGroup>
        <SectionHint>Clique no autor para rolar até suas obras</SectionHint>
      </SectionHeader>

      <TopAuthorsGrid>
        {topAuthors.map((entry) => {
          const isFirst = entry.rank === 1;
          return (
            <AuthorHighlightCard
              key={entry.autor}
              type="button"
              isFirst={isFirst}
              onClick={() => scrollToAuthor(entry.autor)}
              title={`Ir para os livros de ${entry.autor}`}
            >
              <CardTopRow>
                <RankBadge isFirst={isFirst}>
                  {isFirst && <Crown size={11} />}
                  Top #{entry.rank}
                </RankBadge>
                <BookCountPill>
                  {entry.count} {entry.count === 1 ? 'livro' : 'livros'}
                </BookCountPill>
              </CardTopRow>

              <AuthorName>{entry.autor}</AuthorName>

              <CardBottomRow>
                <CategoryLabel>{entry.primaryCategory}</CategoryLabel>
                <JumpIcon className="jump-icon">
                  <CornerRightDown size={14} />
                </JumpIcon>
              </CardBottomRow>
            </AuthorHighlightCard>
          );
        })}
      </TopAuthorsGrid>
    </HighlightSection>
  );
};