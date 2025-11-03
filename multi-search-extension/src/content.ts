function createSearchUI() {
    console.log('createSearchUI called'); // デバッグ用ログ
    const existingUI = document.getElementById('custom-search-ui');
    if (existingUI) {
        console.log('Search UI already exists'); // デバッグ用ログ
        return;
    }

    const searchContainer = document.createElement('div');
    searchContainer.id = 'custom-search-ui';

    const input = document.createElement('input');
    input.type = 'text';
    input.placeholder = 'Enter search term';

    const resultCount = document.createElement('span');
    resultCount.id = 'search-result-count';
    resultCount.textContent = '0 matches';

    const closeButton = document.createElement('button');
    closeButton.textContent = 'Close';
    closeButton.onclick = () => {
        document.getElementById('custom-search-ui')?.remove();
        removeHighlights();
    };

    searchContainer.appendChild(input);
    searchContainer.appendChild(resultCount);
    searchContainer.appendChild(closeButton);
    document.body.appendChild(searchContainer);

    input.addEventListener('input', () => {
        const searchTerm = input.value;
        const matches = performSearch(searchTerm);
        resultCount.textContent = `${matches} matches`;
    });
}

// 検索結果をハイライト
function performSearch(searchTerm: string): number {
    removeHighlights(); // 既存のハイライトを削除

    if (!searchTerm) return 0;

    // 'g' (グローバル) フラグを使って、すべての一致箇所を取得できるようにします
    const regex = new RegExp(searchTerm, 'gi');
    let count = 0;

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    while (walker.nextNode()) {
        const node = walker.currentNode as Text;
        const parent = node.parentNode as HTMLElement;

        // node.nodeValueのテスト前にregexのlastIndexをリセットするために、
        // splitメソッドを使うアプローチが有効です。

        // 検索文字列が含まれているかチェックし、含まれていなければスキップ
        if (node.nodeValue && node.nodeValue.match(regex)) { 
            const fragment = document.createDocumentFragment();
            // 正規表現でテキストを分割（partsには検索キーワードの前後が格納される）
            const parts = (node.nodeValue || '').split(regex); 
            // 正規表現でマッチした部分（ハイライト対象）
            const matches = (node.nodeValue || '').match(regex) || [];

            parts.forEach((part, index) => {
                // 1. マッチしなかった部分のテキストノードを追加
                fragment.appendChild(document.createTextNode(part)); 
                
                // 2. 間に挟まるマッチした部分（ハイライト）を追加
                if (index < parts.length - 1) {
                    const highlight = document.createElement('span');
                    
                    // ★重要: マッチした文字列をtextContentに設定★
                    // split()の結果、partsの長さは (マッチ数 + 1) になるため、
                    // indexを使ってmatches配列から対応する要素を取得します。
                    highlight.textContent = matches[index]; 
                    
                    highlight.className = 'search-highlight';
                    // 元のテキストを保持する処理はremoveHighlightsで使われるため、ここでは元のnodeValue全体をセットするのは不適切です。
                    // 代わりに、removeHighlightsを修正して、元のテキストを正しく復元できるようにします。
                    
                    fragment.appendChild(highlight);
                    count++;
                }
            });

            parent.replaceChild(fragment, node);
        }
    }
    
    // removeHighlights の修正が必要なため、この関数も修正します

    return count;
}

// 既存のハイライトを削除
function removeHighlights() {
    const highlights = document.querySelectorAll('.search-highlight');
    highlights.forEach((highlight) => {
        const parent = highlight.parentNode;
        if (parent) {
            // todo: 元のテキストを保持するように修正
            parent.replaceChild(document.createTextNode(highlight.textContent || ''), highlight);
        }
    });
}

// todo: ショートカットキーを押したときのみ起動させる
createSearchUI();