import { useEffect, useRef, useState } from 'react';
import { pageRoutes } from 'src/routes';
import * as Styled from './styles'

interface StickyHeaderProps {
    hideMenu?: boolean,
}

function StickyHeader({ hideMenu = false }: StickyHeaderProps) {
    const placeholderRef = useRef<HTMLDivElement>(null);
    const menuRef = useRef<HTMLDivElement>(null);
    const [isStuck, setIsStuck] = useState(false);
    const [menuHeight, setMenuHeight] = useState(0);

    useEffect(() => {
        if (hideMenu) return;

        let frame = 0;

        const update = () => {
            frame = 0;
            const placeholder = placeholderRef.current;
            const menu = menuRef.current;
            if (!placeholder || !menu) return;

            // The placeholder keeps its place in the page flow, so its position
            // tells us when the menu should switch to fixed mode.
            setIsStuck(placeholder.getBoundingClientRect().top <= 0);
            setMenuHeight(menu.offsetHeight);
        };

        const requestUpdate = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };

        update();
        window.addEventListener('scroll', requestUpdate, { passive: true });
        window.addEventListener('resize', requestUpdate);

        return () => {
            window.removeEventListener('scroll', requestUpdate);
            window.removeEventListener('resize', requestUpdate);
            if (frame) cancelAnimationFrame(frame);
        };
    }, [hideMenu]);

    return <>
        <Styled.Container>
            <img src='/logo_panel.png' alt="Diário de Rolê - Logo do blog" />
            {!hideMenu && <Styled.Placeholder
                ref={placeholderRef}
                $height={isStuck ? menuHeight : undefined}
            >
                <Styled.Menu ref={menuRef} $stuck={isStuck}>
                    <nav>
                        <a href="/#sobre">Sobre</a>
                        <a href={pageRoutes.FORMULARIO}>Contato</a>
                        <a href="/#parceria">Parcerias</a>
                        <a href="/#indicacoes">Indicações</a>
                        <a href="/#videos">Vídeos</a>
                    </nav>
                </Styled.Menu>
            </Styled.Placeholder>}
        </Styled.Container>
    </>
}

export default StickyHeader;
