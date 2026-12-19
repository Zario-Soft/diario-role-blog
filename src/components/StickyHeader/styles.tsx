import styled from "styled-components";
import { Centralized } from "../general-styles";

export const Container = styled.header`
  ${Centralized}
  width: 100%;

  img {
    width: 1000px;
    height: 500px;
  }

  a {
    color: white;
    text-decoration: none;
    white-space: nowrap;
    transition: color 0.2s ease;

    &:hover,
    &:focus-visible {
      color: var(--text-secondary-color);
    }
  }

  @media (max-width: 1000px) {
    img {
      width: 80%;
      height: 80%;
    }
  }
`;

// Keeps the menu's space in the page while the menu itself is fixed to the top.
export const Placeholder = styled.div<{ $height?: number }>`
  width: 100%;
  min-height: ${({ $height }) => ($height ? `${$height}px` : "auto")};
`;

export const Menu = styled.div<{ $stuck: boolean }>`
  box-sizing: border-box;
  width: 100%;
  padding: 10px 16px;
  background-color: #1a1919;
  color: var(--text-primary-color);
  transition: box-shadow 0.2s ease;

  ${({ $stuck }) =>
    $stuck &&
    `
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 4;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.35);
  `}

  nav {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    row-gap: 4px;
  }

  nav a + a::before {
    content: "|";
    margin: 0 0.6em;
    color: var(--text-primary-color);
  }

  @media (max-width: 600px) {
    padding: 8px 12px;

    nav a + a::before {
      margin: 0 0.4em;
    }
  }
`;
