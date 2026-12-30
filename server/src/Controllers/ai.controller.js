
const aiService = require('../Services/ai.service');

module.exports.getResponse = async (req, res) => {
    try {
        const { code } = req.body;

        if (!code || typeof code !== 'string' || !code.trim()) {
            return res.status(400).json({
                success: false,
                message: 'Please provide code to review'
            });
        }

        const response = await aiService(code);

        return res.status(200).json({
            success: true,
            review: response
        });

    } catch (error) {
        console.error('AI Controller Error:', error.message);

        const statusCode = error.status === 429 ? 429 :
                           error.status === 503 ? 503 : 500;

        return res.status(statusCode).json({
            success: false,
            message: error.message || 'Something went wrong'
        });
    }
};
