const express = require('express');
const axios = require('axios');
const path = require('path');
const app = express();
const port = 3000;

// 正确配置静态文件目录（当前目录下的 public）
app.use(express.static(path.join(__dirname,  '..', 'public')));

app.get('/', (req, res) => {
    // 修复路径：直接访问 public/index.html
    res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

// 金价接口（逻辑不变，路径正确）
app.get('/api/gold-price', async (req, res) => {
    console.log("✅ 接口被调用：/api/gold-price");
    try {
        const response = await axios.get('https://api.mxin.moe/api/v1/gold/price', {
            timeout: 5000
        });
        
        const price = response.data.data.goldPrice;
        const now = new Date();
        
        res.json({
            status: 'success',
            data: {
                symbol: '沪行现货',
                price: price,
                unit: 'CNY/gram',
                price_text: price + '人民币/克',
                update_time: now.toLocaleString('zh-CN', { timeZone: 'Asia/Shanghai' }),
                timestamp: now.getTime()
            }
        });
    } catch (error) {
        console.error("❌ 获取金价失败：", error.message);
        res.status(500).json({ 
            status: 'error', 
            message: '获取金价失败，请稍后重试' 
        });
    }
});

app.listen(port, () => {
    console.log(`✅ 服务启动成功：http://localhost:${port}`);
});