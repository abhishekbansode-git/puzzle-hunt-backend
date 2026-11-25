/**
 * Puzzle #26: Spot The Difference
 */
import { escapeHtml, cleanLetters, renderClueHeader } from '../helpers.js';

export function renderClue(spot, isAnswer, themeId, clueNum = 26) {
  const theme = parseInt(themeId) || 1 || 1;
  const cleaned = cleanLetters(spot);
  const targetWord = (cleaned && !cleaned.startsWith('LOCATION') && !cleaned.startsWith('ANSWER') && cleaned !== 'LIVINGROOM') ? cleaned.replace(/[^A-Z]/g, '') : 'TELEVISION';
  const letters = (targetWord || 'TELEVISION').toUpperCase().split('');

  const isDesign2Or4 = (theme === 2 || theme === 4);
  const designFolder = isDesign2Or4 ? 'design2' : 'design1';

  const design1Items = [
    { id: 'basket1', name: 'Basket 1', file: 'basket.png', x: 41, y: 203, w: 78, rot: 0, scaleY: 1 },
    { id: 'bunny_egg1', name: 'Bunny in Egg 1', file: '6.png', x: 127, y: 204, w: 52, rot: 9, scaleY: 1 },
    { id: 'hairband1', name: 'Hairband 1', file: 'Hairband.png', x: 193, y: 210, w: 86, rot: 0, scaleY: 1 },
    { id: 'bunny_glasses1', name: 'Bunny Glasses 1', file: '10.png', x: 292, y: 207, w: 65, rot: 0, scaleY: 1 },
    { id: 'cake1', name: 'Cake 1', file: 'Cake.png', x: 373, y: 203, w: 70, rot: 0, scaleY: 1 },

    { id: 'tree1', name: 'Tree 1', file: 'Tree.png', x: 33, y: 300, w: 82, rot: 0, scaleY: 1 },
    { id: 'sofa1', name: 'Sofa 1', file: 'Sofa.png', x: 119, y: 308, w: 158, rot: 0, scaleY: 1 },
    { id: 'egg_cluster1', name: 'Egg Cluster 1', file: '24.png', x: 276, y: 305, w: 70, rot: 0, scaleY: 1 },
    { id: 'basket2', name: 'Basket 2', file: 'basket.png', x: 370, y: 303, w: 78, rot: 0, scaleY: 1 },

    { id: 'tv', name: '⭐ Television (Odd One)', file: 'Television.png', x: 103, y: 400, w: 117, rot: 0, scaleY: 1 },
    { id: 'bunny_egg2', name: 'Bunny in Egg 2', file: '6.png', x: 236, y: 381, w: 52, rot: 8, scaleY: 1 },
    { id: 'tree2', name: 'Tree 2', file: 'Tree.png', x: 298, y: 348, w: 82, rot: 0, scaleY: 1 },
    { id: 'bunny_glasses2', name: 'Bunny Glasses 2', file: '10.png', x: 382, y: 402, w: 65, rot: 0, scaleY: 1 },

    { id: 'cake2', name: 'Cake 2', file: 'Cake.png', x: 36, y: 466, w: 68, rot: 0, scaleY: 1 },
    { id: 'egg_cluster2', name: 'Egg Cluster 2', file: '24.png', x: 111, y: 510, w: 70, rot: 0, scaleY: 1 },
    { id: 'sofa2', name: 'Sofa 2', file: 'Sofa.png', x: 192, y: 495, w: 158, rot: 0, scaleY: 1 },
    { id: 'hairband2', name: 'Hairband 2', file: 'Hairband.png', x: 358, y: 500, w: 86, rot: 0, scaleY: 1 }
  ];

  const design2Items = [
    { id: 'basket1', name: 'Basket 1', file: 'basket.png', x: 41, y: 203, w: 78, rot: 0, scaleY: 1 },
    { id: 'bunny_egg1', name: 'Bunny in Egg 1', file: '6.png', x: 127, y: 204, w: 60, rot: 0, scaleY: 1 },
    { id: 'hairband1', name: 'Hairband 1', file: 'Hairband.png', x: 193, y: 210, w: 86, rot: 0, scaleY: 1 },
    { id: 'bunny_glasses1', name: 'Bunny Glasses 1', file: '10.png', x: 301, y: 198, w: 60, rot: 19, scaleY: 1 },
    { id: 'cake1', name: 'Cake 1', file: 'Cake.png', x: 375, y: 202, w: 70, rot: 0, scaleY: 1 },

    { id: 'tree1', name: 'Tree 1', file: 'Tree.png', x: 27, y: 327, w: 82, rot: 0, scaleY: 1 },
    { id: 'sofa1', name: 'Sofa 1', file: 'Sofa.png', x: 113, y: 308, w: 158, rot: 0, scaleY: 1 },
    { id: 'egg_cluster1', name: 'Egg Cluster 1', file: '24.png', x: 281, y: 307, w: 76, rot: 14, scaleY: 1 },
    { id: 'basket2', name: 'Basket 2', file: 'basket.png', x: 375, y: 303, w: 78, rot: 0, scaleY: 1 },

    { id: 'tv', name: '⭐ Television (Odd One)', file: 'Television.png', x: 103, y: 400, w: 117, rot: 0, scaleY: 1 },
    { id: 'bunny_egg2', name: 'Bunny in Egg 2', file: '6.png', x: 235, y: 396, w: 60, rot: 0, scaleY: 1 },
    { id: 'tree2', name: 'Tree 2', file: 'Tree.png', x: 302, y: 371, w: 82, rot: 0, scaleY: 1 },
    { id: 'bunny_glasses2', name: 'Bunny Glasses 2', file: '10.png', x: 386, y: 402, w: 60, rot: 19, scaleY: 1 },

    { id: 'cake2', name: 'Cake 2', file: 'Cake.png', x: 31, y: 466, w: 68, rot: 0, scaleY: 1 },
    { id: 'egg_cluster2', name: 'Egg Cluster 2', file: '24.png', x: 106, y: 509, w: 76, rot: 14, scaleY: 1 },
    { id: 'sofa2', name: 'Sofa 2', file: 'Sofa.png', x: 192, y: 495, w: 158, rot: 0, scaleY: 1 },
    { id: 'hairband2', name: 'Hairband 2', file: 'Hairband.png', x: 358, y: 500, w: 86, rot: 0, scaleY: 1 }
  ];

  const design4Items = [
    { id: 'basket1', name: 'Basket 1', file: 'basket.png', x: 41, y: 203, w: 78, rot: 0, scaleY: 1 },
    { id: 'bunny_egg1', name: 'Bunny in Egg 1', file: '6a.png', x: 127, y: 204, w: 52, rot: 9, scaleY: 1 },
    { id: 'hairband1', name: 'Hairband 1', file: 'Hairband.png', x: 193, y: 210, w: 86, rot: 0, scaleY: 1 },
    { id: 'bunny_glasses1', name: 'Bunny Glasses 1', file: '10a.png', x: 296, y: 219, w: 60, rot: 19, scaleY: 1 },
    { id: 'cake1', name: 'Cake 1', file: 'Cake.png', x: 375, y: 202, w: 70, rot: 0, scaleY: 1 },

    { id: 'tree1', name: 'Tree 1', file: 'Tree.png', x: 27, y: 327, w: 82, rot: 0, scaleY: 1 },
    { id: 'sofa1', name: 'Sofa 1', file: 'Sofa.png', x: 113, y: 308, w: 158, rot: 0, scaleY: 1 },
    { id: 'egg_cluster1', name: 'Egg Cluster 1', file: '24.png', x: 281, y: 307, w: 76, rot: 14, scaleY: 1 },
    { id: 'basket2', name: 'Basket 2', file: 'basket.png', x: 375, y: 303, w: 78, rot: 0, scaleY: 1 },

    { id: 'tv', name: '⭐ Television (Odd One)', file: 'Television.png', x: 103, y: 400, w: 117, rot: 0, scaleY: 1 },
    { id: 'bunny_egg2', name: 'Bunny in Egg 2', file: '6a.png', x: 236, y: 382, w: 52, rot: 8, scaleY: 1 },
    { id: 'tree2', name: 'Tree 2', file: 'Tree.png', x: 302, y: 371, w: 82, rot: 0, scaleY: 1 },
    { id: 'bunny_glasses2', name: 'Bunny Glasses 2', file: '10a.png', x: 386, y: 411, w: 60, rot: 19, scaleY: 1 },

    { id: 'cake2', name: 'Cake 2', file: 'Cake.png', x: 31, y: 466, w: 68, rot: 0, scaleY: 1 },
    { id: 'egg_cluster2', name: 'Egg Cluster 2', file: '24.png', x: 106, y: 509, w: 76, rot: 14, scaleY: 1 },
    { id: 'sofa2', name: 'Sofa 2', file: 'Sofa.png', x: 192, y: 495, w: 158, rot: 0, scaleY: 1 },
    { id: 'hairband2', name: 'Hairband 2', file: 'Hairband.png', x: 358, y: 500, w: 86, rot: 0, scaleY: 1 }
  ];

  const design3Items = [
    { id: 'basket1', name: 'Basket 1', file: 'basket.png', x: 41, y: 203, w: 78, rot: 0, scaleY: 1 },
    { id: 'bunny_egg1', name: 'Bunny in Egg 1', file: '6a.png', x: 127, y: 204, w: 52, rot: 9, scaleY: 1 },
    { id: 'hairband1', name: 'Hairband 1', file: 'Hairband.png', x: 193, y: 210, w: 86, rot: 0, scaleY: 1 },
    { id: 'bunny_glasses1', name: 'Bunny Glasses 1', file: '10a.png', x: 292, y: 207, w: 65, rot: 0, scaleY: 1 },
    { id: 'cake1', name: 'Cake 1', file: 'Cake.png', x: 373, y: 203, w: 70, rot: 0, scaleY: 1 },

    { id: 'tree1', name: 'Tree 1', file: 'Tree.png', x: 33, y: 300, w: 82, rot: 0, scaleY: 1 },
    { id: 'sofa1', name: 'Sofa 1', file: 'Sofa.png', x: 119, y: 308, w: 158, rot: 0, scaleY: 1 },
    { id: 'egg_cluster1', name: 'Egg Cluster 1', file: '24a.png', x: 280, y: 301, w: 70, rot: 0, scaleY: 1 },
    { id: 'basket2', name: 'Basket 2', file: 'basket.png', x: 370, y: 303, w: 78, rot: 0, scaleY: 1 },

    { id: 'tv', name: '⭐ Television (Odd One)', file: 'Television.png', x: 103, y: 400, w: 117, rot: 0, scaleY: 1 },
    { id: 'bunny_egg2', name: 'Bunny in Egg 2', file: '6a.png', x: 236, y: 381, w: 52, rot: 8, scaleY: 1 },
    { id: 'tree2', name: 'Tree 2', file: 'Tree.png', x: 298, y: 348, w: 82, rot: 0, scaleY: 1 },
    { id: 'bunny_glasses2', name: 'Bunny Glasses 2', file: '10a.png', x: 380, y: 402, w: 65, rot: 0, scaleY: 1 },

    { id: 'cake2', name: 'Cake 2', file: 'Cake.png', x: 36, y: 466, w: 68, rot: 0, scaleY: 1 },
    { id: 'egg_cluster2', name: 'Egg Cluster 2', file: '24a.png', x: 113, y: 510, w: 70, rot: 0, scaleY: 1 },
    { id: 'sofa2', name: 'Sofa 2', file: 'Sofa.png', x: 192, y: 495, w: 158, rot: 0, scaleY: 1 },
    { id: 'hairband2', name: 'Hairband 2', file: 'Hairband.png', x: 358, y: 500, w: 86, rot: 0, scaleY: 1 }
  ];

  let items;
  if (theme === 2) {
    items = design2Items;
  } else if (theme === 4) {
    items = design4Items;
  } else if (theme === 3) {
    items = design3Items;
  } else {
    items = design1Items;
  }

  const itemsHtml = items.map(item => `
    <div class="clue26-item-sprite" style="left:${item.x}px; top:${item.y}px; width:${item.w}px; transform:rotate(${item.rot || 0}deg) scaleY(${item.scaleY || 1}); transform-origin:center center;">
      <img src="assets/graphics/clue26/${designFolder}/${item.file}" alt="${item.id}">
    </div>
  `).join('');

  const dashW = 23;
  const dashH = 2;
  const slotsGap = 3.5;
  const letterSize = 21;
  const letterOffsetY = 6;

  const slotsHtml = letters.map(letter => `
    <div class="clue26-dash-slot" style="width:${dashW}px;">
      ${isAnswer ? `<span class="clue26-solved-letter" style="font-size:${letterSize}px; bottom:${letterOffsetY}px;">${escapeHtml(letter)}</span>` : ''}
      <div class="clue26-dash-bar" style="width:${dashW}px; height:${dashH}px;"></div>
    </div>
  `).join('');

  const poem = `Look closely at each pair,<br>one thing isn't quite fair.<br>Spot what's not the same,<br>to find your next hiding place.`;

  return `
    <div class="clue-card-content clue26-spotdiff-wrap" style="position:relative; width:100%; height:100%;">
      <!-- Header Group at Y: 54px -->
      <div style="position:absolute; top:54px; left:0; width:100%; text-align:center; z-index:15;">
        ${renderClueHeader(clueNum || 26, poem, theme)}
      </div>

      <!-- 17 Items Scattered Layer -->
      <div class="clue26-items-layer" style="position:absolute; inset:0; width:100%; height:100%; pointer-events:none;">
        ${itemsHtml}
      </div>

      <!-- Answer Dashes at Y: 625px -->
      <div class="clue26-answer-group" style="position:absolute; top:625px; left:0; width:100%; display:flex; justify-content:center; align-items:flex-end; gap:${slotsGap}px; z-index:20;">
        ${slotsHtml}
      </div>
    </div>
  `;
}
