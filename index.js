
let numArray = [];

function addNumber() {
    const input = document.getElementById('inputNum');
    const value = parseFloat(input.value);
    
    if (!isNaN(value)) {
        numArray.push(value);
        renderArray();
        input.value = ''; 
    } else {
        alert("Vui lòng nhập một số hợp lệ!");
    }
}

function renderArray() {
    document.getElementById('arrayDisplay').innerHTML = 
        `<i class="bi bi-lightbulb"></i> Danh sách mảng: [${numArray.join(', ')}]`;
}



// 1. Tổng số dương
function sumPositive() {
    const sum = numArray.filter(n => n > 0).reduce((a, b) => a + b, 0);
    document.querySelector('#collapse1 .result-area').innerText = `Tổng số dương: ${sum}`;
}

// 2. Đếm số dương
function countPositive() {
    const count = numArray.filter(n => n > 0).length;
    document.querySelector('#collapse2 .result-area').innerText = `Số dương: ${count}`;
}

// 3. Tìm số nhỏ nhất
function findMin() {
    if (numArray.length === 0) return;
    const min = Math.min(...numArray);
    document.querySelector('#collapse3 .result-area').innerText = `Số nhỏ nhất: ${min}`;
}

// 4. Tìm số dương nhỏ nhất
function findMinPositive() {
    const positiveNums = numArray.filter(n => n > 0);
    const resultArea = document.querySelector('#collapse4 .result-area');
    
    if (positiveNums.length > 0) {
        const minPos = Math.min(...positiveNums);
        resultArea.innerText = `Số dương nhỏ nhất: ${minPos}`;
    } else {
        resultArea.innerText = "Không có số dương trong mảng";
    }
}

// 5. Tìm số chẵn cuối cùng
function findLastEven() {
    const lastEven = numArray.slice().reverse().find(n => n % 2 === 0);
    const result = lastEven !== undefined ? lastEven : -1;
    document.querySelector('#collapse5 .result-area').innerText = `Số chẵn cuối cùng: ${result}`;
}

// 6. Đổi chỗ
function swapElements() {
    const pos1 = parseInt(document.querySelectorAll('#collapse6 input')[0].value);
    const pos2 = parseInt(document.querySelectorAll('#collapse6 input')[1].value);
    
    if (numArray[pos1] !== undefined && numArray[pos2] !== undefined) {
        let temp = numArray[pos1];
        numArray[pos1] = numArray[pos2];
        numArray[pos2] = temp;
        renderArray();
        document.querySelector('#collapse6 .result-area').innerText = `Mảng sau khi đổi: [${numArray.join(', ')}]`;
    } else {
        alert("Vị trí không hợp lệ!");
    }
}

// 7. Sắp xếp tăng dần
function sortArray() {
    numArray.sort((a, b) => a - b);
    renderArray();
    document.querySelector('#collapse7 .result-area').innerText = `Mảng tăng dần: [${numArray.join(', ')}]`;
}

// 8. Tìm số nguyên tố đầu tiên
function findFirstPrime() {
    const isPrime = (n) => {
        if (n < 2) return false;
        for (let i = 2; i <= Math.sqrt(n); i++) {
            if (n % i === 0) return false;
        }
        return true;
    };
    
    const firstPrime = numArray.find(isPrime);
    const result = firstPrime !== undefined ? firstPrime : -1;
    document.querySelector('#collapse8 .result-area').innerText = `Số nguyên tố đầu tiên: ${result}`;
}

// 9. Đếm số nguyên (Cho mảng số thực mới)
let realNumArray = [];
function addRealNumber() {
    const input = document.querySelector('#collapse9 input');
    const val = parseFloat(input.value);
    if (!isNaN(val)) {
        realNumArray.push(val);
        input.value = '';
        document.querySelector('#collapse9 .result-area').innerText = `Mảng hiện tại: [${realNumArray.join(', ')}]`;
    }
}

function countIntegers() {
    const count = realNumArray.filter(n => Number.isInteger(n)).length;
    document.querySelector('#collapse9 .result-area').innerText = `Số lượng số nguyên: ${count}`;
}

// 10. So sánh âm và dương
function compareAmDuong() {
    const positive = numArray.filter(n => n > 0).length;
    const negative = numArray.filter(n => n < 0).length;
    let result = "";
    
    if (positive > negative) result = "Số dương > Số âm";
    else if (positive < negative) result = "Số âm > Số dương";
    else result = "Số dương = Số âm";
    
    document.querySelector('#collapse10 .result-area').innerText = result;
}

// Gán sự kiện cho các nút (Để HTML gọn gàng hơn)
document.addEventListener('DOMContentLoaded', () => {

    document.querySelector('.btn-primary').onclick = addNumber;
    document.querySelector('#collapse1 button').onclick = sumPositive;
    document.querySelector('#collapse2 button').onclick = countPositive;
    document.querySelector('#collapse3 button').onclick = findMin;
    document.querySelector('#collapse4 button').onclick = findMinPositive;
    document.querySelector('#collapse5 button').onclick = findLastEven;
    document.querySelector('#collapse6 button').onclick = swapElements;
    document.querySelector('#collapse7 button').onclick = sortArray;
    document.querySelector('#collapse8 button').onclick = findFirstPrime;
    document.querySelector('#collapse9 .btn-secondary').onclick = addRealNumber;
    document.querySelector('#collapse9 .btn-primary').onclick = countIntegers;
    document.querySelector('#collapse10 button').onclick = compareAmDuong;
});