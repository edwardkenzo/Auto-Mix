document.getElementById('calcBtn').addEventListener('click', function() {
    let total = parseFloat(document.getElementById('totalVolume').value);
    if (isNaN(total) || total <= 0) {
        alert("Введите правильный объем!");
        return;
    }

    let primer = total * 0.4;
    let basecoat = total * 0.4;
    let clearcoat = total * 0.2;

    document.getElementById('result').innerHTML = `
        <p>Грунт: ${primer.toFixed(1)} мл</p>
        <p>Базовая краска: ${basecoat.toFixed(1)} мл</p>
        <p>Лак: ${clearcoat.toFixed(1)} мл</p>
    `;
});

document.getElementById('colorPicker').addEventListener('change', function(event) {
    let file = event.target.files[0];
    if (!file) return;

    let reader = new FileReader();
    reader.onload = function(e) {
        let img = new Image();
        img.src = e.target.result;
        img.onload = function() {
            let canvas = document.createElement('canvas');
            canvas.width = img.width;
            canvas.height = img.height;
            let ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0);
            let data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;

            let r = 0, g = 0, b = 0, count = 0;
            for (let i = 0; i < data.length; i += 4) {
                r += data[i];
                g += data[i + 1];
                b += data[i + 2];
                count++;
            }
            r = Math.round(r / count);
            g = Math.round(g / count);
            b = Math.round(b / count);

            document.getElementById('colorResult').innerHTML = `
                <p>Средний цвет: rgb(${r}, ${g}, ${b})</p>
                <div style="width:100px;height:100px;background:rgb(${r},${g},${b});margin:auto;"></div>
            `;
        };
    };
    reader.readAsDataURL(file);
});