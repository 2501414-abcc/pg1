document.addEventListener("DOMContentLoaded", function () {
    const input = document.getElementById("sleep-input");
    const button = document.getElementById("add-button");
    const recordArea = document.getElementById("record-area");
    const countArea = document.getElementById("count-area");

    const editPage = document.getElementById("edit-page");
    const listPage = document.getElementById("list-page");
    const editInput = document.getElementById("edit-input");
    const saveButton = document.getElementById("save-button");
    const cancelButton = document.getElementById("cancel-button");


    
    const savedData = localStorage.getItem("sleepRecords");
    const sleepRecords = savedData ? JSON.parse(savedData) : [];

    let editId = null;


    function displayRecords() {
        // 表示エリアを一度クリア
        recordArea.innerHTML = "";

        // 配列の内容を1つずつ表示
        sleepRecords.forEach(function(record,index) {
            const div = document.createElement("div");
            div.className = "record-item";

            const p = document.createElement("p");
            p.textContent = `${record.text} （${record.date}）`;
            if(record.completed) p.classList.add("completed");

            const toggleButton = document.createElement("button");
            toggleButton.textContent = record.completed ? "未完了に戻す" : "完了";
            toggleButton.addEventListener("click", function() {
                record.completed = !record.completed;
                localStorage.setItem("sleepRecords", JSON.stringify(sleepRecords));
                displayRecords();
            });
            const editButton = document.createElement("button");
            editButton.textContent = "編集";
            editButton.addEventListener("click", function() {
                editId = record.id;
                editInput.value = record.text;
                showPage("edit");
            });

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "削除";
            deleteButton.addEventListener("click", function() {

                sleepRecords.splice(index, 1);
                localStorage.setItem("sleepRecords", JSON.stringify(sleepRecords));
                displayRecords();
            });
            div.appendChild(p);
            div.appendChild(toggleButton);
            div.appendChild(editButton);
            div.appendChild(deleteButton);

            recordArea.appendChild(div);
        });
        countArea.textContent = `記録件数: ${sleepRecords.length}件`
    }

        function showPage(page) {
        if(page === "list") {
            listPage.classList.add("active");
            editPage.classList.remove("active");
        } else if(page === "edit") {
            listPage.classList.remove("active");
            editPage.classList.add("active");
        }
    }

        button.addEventListener("click", function() {
            const text = input.value.trim();
            if(!text) { alert("入力してください"); return; }

            const now = new Date();
                const record = {
                    id: Date.now(),
                    text: text,
                    date: now.toLocaleString(),
                    completed: false
        };
        sleepRecords.push(record);
            localStorage.setItem("sleepRecords", JSON.stringify(sleepRecords));
            displayRecords();
            input.value = "";
    });

        saveButton.addEventListener("click", function() {
            const text = editInput.value.trim();
            if(!text) { alert("入力してください"); return; }

            const record = sleepRecords.find(r => r.id === editId);
            if(record) {
                record.text = text;
                localStorage.setItem("sleepRecords", JSON.stringify(sleepRecords));
        }

        displayRecords();
        showPage("list");
    });
    cancelButton.addEventListener("click", function() {
        showPage("list");
    });

    // 初期表示
    displayRecords();
});