(function puzzleGarageSolver() {

    const brandStyle = "color: #00f2ff; font-weight: bold; font-size: 16px; font-family: 'Courier New', monospace; text-shadow: 2px 2px 4px #0044ff;";
    const successStyle = "background: #000; color: #00ff00; border: 1px solid #00ff00; padding: 5px 10px; font-weight: bold; border-radius: 4px; font-family: 'Courier New', monospace;";
    const infoStyle = "color: #ff00ff; font-style: italic; font-family: 'Courier New', monospace;";

    console.log("%c[SYSTEMS] Initializing Omega Solver...", brandStyle);

    [1, 2].forEach(id => {

        const scope = paper.PaperScope._scopes[id];

        if (!scope || !scope.project) return;

        scope.activate();

        const board = window.Game?.board;
        const offset = board?.group?.position || board?.defaultLayer?.position || scope.view.center;

        const allItems = scope.project.getItems({

            class: paper.Item,
            recursive: true

        });

        let count = 0;
        [...allItems].forEach(item => {

            if (item.part && item.part.centerPos) {
                if (item.matrix) {
                    item.matrix.tx = 0;
                    item.matrix.ty = 0;
                }

                item.position.x = offset.x + item.part.centerPos.x;
                item.position.y = offset.y + item.part.centerPos.y;
                item.locked = false;

                if (typeof item.drop === 'function') {
                    try { item.drop(); } catch(e) {}
                }
                count++;
            }
        });

        if (count > 0) {
            scope.view.draw();
            console.log(`%c> SCOPE_${id}_LINK_ESTABLISHED`, infoStyle);
            console.log(`%c✔ ${count} PIECES SYNCHRONIZED TO COORDINATES`, successStyle);
        }
    });

    console.log("%c[SYSTEM] PUZZLE_STATUS: COMPLETED. Your logic was a Genjutsu. This is the reality.", brandStyle);

})();