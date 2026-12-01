import styled from '@emotion/styled';

export const HighlightSection = styled.section`
  margin-bottom: 28px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`;

export const SectionTitleGroup = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
`;

export const TitleIcon = styled.span`
  color: ${({ theme }) => theme.colors.primary};
  display: inline-flex;
`;

export const SectionTitle = styled.h3`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 14px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  letter-spacing: -0.01em;
`;

export const SectionHint = styled.span`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 11.5px;
  color: ${({ theme }) => theme.colors.textMuted};
`;

export const TopAuthorsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
    gap: 12px;
  }
`;

interface RankStyleProps {
  isFirst: boolean;
}

export const AuthorHighlightCard = styled('button', {
  shouldForwardProp: (prop) => prop !== 'isFirst',
})<RankStyleProps>`
  width: 100%;
  text-align: left;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid
    ${({ theme, isFirst }) =>
      isFirst ? theme.colors.primary : theme.colors.surfaceBorder};
  border-radius: 14px;
  padding: 16px 18px;
  box-shadow: ${({ theme }) => theme.shadows.shadow};
  cursor: pointer;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 12px;
  transition: transform 0.22s ease, box-shadow 0.22s ease,
    border-color 0.22s ease, background-color 0.22s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.surfaceHover};
    box-shadow: ${({ theme }) => theme.shadows.shadowHover};
    border-color: ${({ theme }) => theme.colors.primary};
    transform: translateY(-2px);
  }

  &:hover .jump-icon {
    color: ${({ theme }) => theme.colors.primary};
    transform: translate(2px, 2px);
  }
`;

export const CardTopRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  width: 100%;
`;

export const RankBadge = styled('span', {
  shouldForwardProp: (prop) => prop !== 'isFirst',
})<RankStyleProps>`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 11px;
  font-weight: 700;
  padding: 3px 9px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  background: ${({ theme, isFirst }) =>
    isFirst ? theme.colors.primary : theme.colors.codeBg};
  color: ${({ theme, isFirst }) =>
    isFirst ? '#FFFFFF' : theme.colors.textMuted};
  border: 1px solid
    ${({ theme, isFirst }) =>
      isFirst ? theme.colors.primary : theme.colors.surfaceBorder};
`;

export const BookCountPill = styled.span`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 12px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.primary};
`;

export const AuthorName = styled.div`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 15px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  line-height: 1.35;
  word-break: break-word;
`;

export const CardBottomRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-top: 10px;
  border-top: 1px solid ${({ theme }) => theme.colors.surfaceBorder};
`;

export const CategoryLabel = styled.span`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textMuted};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const JumpIcon = styled.span`
  color: ${({ theme }) => theme.colors.textMuted};
  display: inline-flex;
  flex-shrink: 0;
  transition: color 0.2s ease, transform 0.2s ease;
`;