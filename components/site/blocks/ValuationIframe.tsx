
'use client';

import { useEffect, useRef } from 'react';
import Script from 'next/script';

export function ValuationIframe() {
    const iframeRef = useRef<HTMLIFrameElement>(null);

    const initResizer = () => {
        if (!iframeRef.current || !window.iFrameResize) return;

        window.iFrameResize({
            heightCalculationMethod: 'documentElementOffset',
            onScroll: ({ x, y }) => {
                window.scrollTo({
                    top: y,
                    left: x,
                    behavior: 'smooth'
                });

                return false;
            }
        }, iframeRef.current);
    };

    return (
        <section className="section pd-l-r">
            <div className="container contain_code">

                <Script
                    src="https://cdnjs.cloudflare.com/ajax/libs/iframe-resizer/4.3.6/iframeResizer.min.js"
                    strategy="afterInteractive"
                    onLoad={initResizer}
                />

                <iframe
                    ref={iframeRef}
                    style={{
                        minWidth: '100%',
                        width: '1px',
                        border: 'none'
                    }}
                    title="valuation"
                    src="https://services-immobiliers.valuation.realadvisor.ch/appraise?language=fr"
                    onLoad={initResizer}
                />

            </div>
        </section>
    );
}
