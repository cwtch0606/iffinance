const STORAGE_KEY = "iffinance_stocks";

const DEFAULT_STOCKS = [
    { id: "stock-aapl", ticker: "AAPL", bolsa: "Nasdaq", valor: 235.0, ativos: 10 },
    { id: "stock-msft", ticker: "MSFT", bolsa: "Nasdaq", valor: 420.5, ativos: 5 },
    { id: "stock-ko", ticker: "KO", bolsa: "NYSE", valor: 68.4, ativos: 15 }
];

function escapeHtml(text) {
    return String(text)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function parseNumber(raw) {
    const cleaned = String(raw).trim().replace(/\s+/g, "").replace(",", ".");
    return Number.parseFloat(cleaned);
}

function formatMoney(value) {
    return Number(value).toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

function loadStocks() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved !== null) {
            const parsed = JSON.parse(saved);
            if (Array.isArray(parsed)) return parsed;
        }
    } catch (error) {
        console.warn("Não foi possível carregar dados salvos:", error);
    }
    return DEFAULT_STOCKS.map((item) => ({ ...item }));
}

function saveStocks(stocks) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(stocks));
    } catch (error) {
        console.warn("Não foi possível salvar no localStorage:", error);
    }
}

function collectStocksFromDOM() {
    const cardElements = document.querySelectorAll("#cards .card-stock");
    return Array.from(cardElements).map((card) => {
        const id = card.getAttribute("id");
        const ticker = card.querySelector("header h2").innerText.trim();
        const bolsa = card.querySelector("header h3").innerText.trim();
        const valor = parseNumber(card.dataset.valor ?? card.querySelector("main span span").innerText.replace(/,/g, ""));
        const ativos = Number.parseInt(card.querySelector("footer span span").innerText.trim(), 10) || 0;
        return { id, ticker, bolsa, valor, ativos };
    });
}

function createCardMarkup(stock) {
    const total = stock.valor * stock.ativos;
    return `
        <div class="card-stock" id="${escapeHtml(stock.id)}" data-valor="${stock.valor}" tabindex="0" onmouseenter="showButtons(event)" onmouseleave="hideButtons(event)">
            <header>
                <h2>${escapeHtml(stock.ticker)}</h2>
                <h3>${escapeHtml(stock.bolsa)}</h3>
            </header>
            <main>
                <span>▲ US$ <span>${formatMoney(stock.valor)}</span></span>
            </main>
            <footer>
                <span>Ativos: <span>${stock.ativos}</span></span>
                <span class="total">US$ <span>${formatMoney(total)}</span></span>
            </footer>
            <div class="buttons">
                <button type="button" onclick="openEditCard(event)">Editar</button>
                <button type="button" class="btn-delete" onclick="deleteCard(event)">Excluir</button>
            </div>
        </div>
    `;
}

function updateSummary() {
    const assetsEl = document.getElementById("summary-assets");
    const totalEl = document.getElementById("summary-total");
    if (!assetsEl || !totalEl) return;

    const stocks = collectStocksFromDOM();
    const totalAssets = stocks.reduce((acc, item) => acc + item.ativos, 0);
    const totalValue = stocks.reduce((acc, item) => acc + item.valor * item.ativos, 0);

    assetsEl.innerText = String(totalAssets);
    totalEl.innerText = `US$ ${formatMoney(totalValue)}`;
}

function renderCards(stocks) {
    const cardsContainer = document.querySelector("#cards");
    if (!cardsContainer) return;

    if (stocks.length === 0) {
        cardsContainer.innerHTML = `
            <div class="empty-state">
                <p>Nenhum ativo cadastrado na sua carteira ainda.</p>
                <button type="button" class="btn-add" onclick="openModal('#add')">Adicionar primeiro ativo</button>
            </div>
        `;
    } else {
        cardsContainer.innerHTML = stocks.map(createCardMarkup).join("");
    }

    updateSummary();
}

function openModal(modalId) {
    const modal = document.querySelector(modalId);
    if (!modal) return;
    modal.style.display = "flex";
    const firstInput = modal.querySelector('input[type="text"]');
    if (firstInput) firstInput.focus();
}

function closeModal(modalId) {
    const modal = document.querySelector(modalId);
    if (!modal) return;
    modal.style.display = "none";
}

function handleModalBackdrop(event, modalId) {
    if (event.target === event.currentTarget) {
        closeModal(modalId);
    }
}

function addTicker(event) {
    event.preventDefault();

    const ticker = event.target.ticker.value.trim().toUpperCase();
    const bolsa = event.target.bolsa.value;
    const valor = parseNumber(event.target.valor.value);
    const ativos = Number.parseInt(event.target.ativos.value, 10);

    if (!ticker || Number.isNaN(valor) || valor < 0 || Number.isNaN(ativos) || ativos <= 0) {
        alert("Preencha todos os campos com valores válidos.");
        return;
    }

    const stocks = collectStocksFromDOM();
    const newStock = {
        id: `stock-${Date.now()}`,
        ticker,
        bolsa,
        valor,
        ativos
    };

    stocks.push(newStock);
    saveStocks(stocks);
    renderCards(stocks);

    event.target.reset();
    closeModal("#add");
}

function editTicker(event) {
    event.preventDefault();

    const idcard = event.target.idcard.value;
    const ticker = event.target.editticker.value.trim().toUpperCase();
    const bolsa = event.target.editbolsa.value;
    const valor = parseNumber(event.target.editvalor.value);
    const ativos = Number.parseInt(event.target.editativos.value, 10);

    if (!ticker || Number.isNaN(valor) || valor < 0 || Number.isNaN(ativos) || ativos <= 0) {
        alert("Preencha todos os campos com valores válidos.");
        return;
    }

    const cardStockEdit = document.getElementById(idcard);
    if (!cardStockEdit) return;

    const total = valor * ativos;

    cardStockEdit.dataset.valor = String(valor);
    cardStockEdit.querySelector("header h2").innerText = ticker;
    cardStockEdit.querySelector("header h3").innerText = bolsa;
    cardStockEdit.querySelector("main span span").innerText = formatMoney(valor);
    cardStockEdit.querySelector("footer span span").innerText = String(ativos);
    cardStockEdit.querySelector("footer span.total span").innerText = formatMoney(total);

    saveStocks(collectStocksFromDOM());
    updateSummary();
    closeModal("#edit");
}

function showButtons(event) {
    const cardStock = event.currentTarget;
    const buttons = cardStock.querySelector(".buttons");
    if (buttons) buttons.style.display = "flex";
}

function hideButtons(event) {
    const cardStock = event.currentTarget;
    const buttons = cardStock.querySelector(".buttons");
    if (buttons) buttons.style.display = "none";
}

function deleteCard(event) {
    const buttonDelete = event.currentTarget || event.target;
    const cardStock = buttonDelete.closest(".card-stock");
    if (!cardStock) return;

    cardStock.remove();
    const remaining = collectStocksFromDOM();
    saveStocks(remaining);
    renderCards(remaining);
}

function openEditCard(event) {
    const buttonEdit = event.currentTarget || event.target;
    const cardStock = buttonEdit.closest(".card-stock");
    if (!cardStock) return;

    const idCard = cardStock.getAttribute("id");
    const ticker = cardStock.querySelector("header h2").innerText.trim();
    const bolsa = cardStock.querySelector("header h3").innerText.trim();
    const valor = cardStock.dataset.valor ?? cardStock.querySelector("main span span").innerText.replace(/,/g, "");
    const ativos = cardStock.querySelector("footer span span").innerText.trim();

    document.getElementById("idcard").value = idCard;
    document.getElementById("editticker").value = ticker;
    document.getElementById("editbolsa").value = bolsa;
    document.getElementById("editvalor").value = Number(valor).toFixed(2);
    document.getElementById("editativos").value = ativos;

    openModal("#edit");
}

function handleContactSubmit(event) {
    event.preventDefault();
    const nome = event.target.nome.value.trim();
    const feedback = document.getElementById("contact-feedback");
    if (feedback) {
        feedback.innerText = `Obrigado, ${nome}! Sua mensagem foi enviada com sucesso.`;
    }
    event.target.reset();
}

document.addEventListener("DOMContentLoaded", () => {
    if (document.querySelector("#cards")) {
        const stocks = loadStocks();
        renderCards(stocks);

        if (window.location.hash === "#add") {
            openModal("#add");
            history.replaceState(null, "", window.location.pathname);
        }
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeModal("#add");
        closeModal("#edit");
    }
});
