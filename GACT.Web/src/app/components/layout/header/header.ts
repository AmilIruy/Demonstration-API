import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  template: `
    <header>
        <div class="logo-container">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1808 200">
                <style>
                    .fonte { font: 900 100px "nunito", sans-serif; fill: #0c81c4; }
                    .fonteEletro { font: normal 70px "nunito", sans-serif; fill: #0c81c4; }
                    .fonteNuclear { font: bolder 70px "nunito", sans-serif; fill: #90bf21; stroke: #90bf21; stroke-width: 2; }
                    .fonteEnergia { font: normal 40px "nunito", sans-serif; fill: #b1b1b1; }
                    .luzlinha { fill: none; stroke-linecap: round; stroke-dasharray: 50 100%; stroke-dashoffset: 100; animation: linha 20s linear infinite; }
                    @keyframes linha { 35% { stroke-dashoffset: 100; } 40% { stroke-dashoffset: -100%; } 40.001% { stroke-dashoffset: 100; } }
                    .luzcirculo { stroke: none; fill-opacity: 0; animation: circulo 20s linear infinite; }
                    @keyframes circulo { 39% { fill-opacity: 0; } 41% { fill-opacity: 1; } 41.2% { fill-opacity: 0; } }
                </style>
                <path d="M 25, -10 q 290, -15, 510, 170" stroke="#90bf21" stroke-width="13" fill="none"/>
                <path d="M -110, 35 q 290, -35, 640, 130" stroke="#90bf21" stroke-width="13" fill="none" />
                <path d="M -110, 155 q 310, -190, 930, -20" stroke="#0C81C4" stroke-width="13" fill="none"/>
                <path d="M -110, 45 q 250, 190, 975, -5" stroke="#065179" stroke-width="15" fill="none"/>
                <linearGradient id="glinha" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stop-color="#ffffff" stop-opacity="0%"/>
                    <stop offset="100%" stop-color="#ffffff" stop-opacity="80%"/>
                </linearGradient>
                <path d="M 45, -10 q 290, -15, 510, 170" class="luzlinha" stroke="url(#glinha)" stroke-width="13" fill="none" style="animation-delay:0s"/>
                <path d="M -110, 35 q 290, -15, 650, 130" class="luzlinha" stroke="url(#glinha)" stroke-width="13" fill="none" style="animation-delay:0s"/>
                <path d="M -110, 155 q 310, -190, 930, -20" class="luzlinha" stroke="url(#glinha)" stroke-width="13" fill="none" style="animation-delay:4s"/>
                <path d="M -110, 45 q 250, 190, 975, -5" class="luzlinha" stroke="url(#glinha)" stroke-width="15" fill="none" style="animation-delay:2s"/>
                <radialGradient id="gcirculo">
                    <stop offset="0%" stop-color="#ffffff" stop-opacity="90%"/>
                    <stop offset="50%" stop-color="#ffffff" stop-opacity="80%"/>
                    <stop offset="100%" stop-color="#ffffff" stop-opacity="55%"/>
                </radialGradient>
                <circle cx="550" cy="175" r="25" fill="#90bf21"/>
                <circle cx="830" cy="140" r="25" fill="#0c81c4"/>
                <circle cx="870" cy="35" r="25" fill="#065179"/>
                <circle cx="550" cy="175" r="25" class="luzcirculo" fill="url(#gcirculo)" style="animation-delay:0s"/>
                <circle cx="830" cy="140" r="25" class="luzcirculo" fill="url(#gcirculo)" style="animation-delay:4s"/>
                <circle cx="870" cy="35" r="25" class="luzcirculo" fill="url(#gcirculo)" style="animation-delay:2s"/>
                <path d="M 884, 25 q 7, 8, 2, 19" stroke="#FFFFFF" stroke-linecap="round" stroke-width="3" fill="none"/>
                <path d="M 823, 124 q -12, 4, -10, 17" stroke="#FFFFFF" stroke-linecap="round" stroke-width="3" fill="none"/>
                <path d="M 532, 174 q 0, 10, 9, 15.9" stroke="#FFFFFF" stroke-linecap="round" stroke-width="3" fill="none"/>
                <text x="930" y="130" class="fonte">GACT</text>
                <line x1="1250" y1="20" x2="1250" y2="190" stroke-linecap="round" stroke-width="10" stroke="#0c81c4" />
                <ellipse cx="1400" cy="100" rx="35" ry="85" transform="rotate(45)" transform-origin="1400 100" stroke="#0c81c4" stroke-width="12" fill="transparent"/>
                <ellipse cx="1400" cy="100" rx="35" ry="85" stroke="#90bf21" stroke-width="12" fill="transparent"/>
                <ellipse cx="1400" cy="100" rx="35" ry="85" transform="rotate(-45)" transform-origin="1400 100" stroke="#0c81c4" stroke-width="12" fill="transparent"/>
                <ellipse cx="1400" cy="100" rx="35" ry="85" transform="rotate(90)" transform-origin="1400 100" stroke="#90bf21" stroke-width="12" fill="transparent"/>        
                <circle cx="1437" cy="87" r="34" fill="#0c81c4"/>
                <circle cx="1400" cy="100" r="50" fill="#FFFFFF"/>
                <circle cx="1360" cy="117" r="35" fill="#90bf21"/>
                <text x="1510" y="80" class="fonteEletro">Eletro</text>
                <text x="1510" y="135" class="fonteNuclear">nuclear</text>
                <text x="1510" y="175" class="fonteEnergia">Energia Limpa</text>
            </svg>
        </div>
    </header>
  `,
  styles: [`
    header { background: white; padding: 0rem; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
    .logo-container { width: 100%; max-width: 1808px; margin: 0 auto; padding: 0rem; }
    .logo-container svg { width: 100%; height: auto; max-height: 150px; display: block; }
  `]
})
export class HeaderComponent {}
