window.projectConfig = {
  "githubUrl": "https://github.com/swuliuyun/diffdehaze_code",
  "paperUrl": "",
  "authors": [],
  "affiliations": [],
  "venue": {
    "zh": "",
    "en": ""
  },
  "abstract": {
    "zh": "真实夜间雾霾场景中复杂的非均匀光照、雾霾散射及低照度退化，限制了现有图像去雾方法的泛化能力。针对上述问题，本文提出一种基于退化残差引导扩散的真实夜间图像去雾方法。首先，设计潜空间退化残差预测模块，通过在固定噪声水平下估计并消除雾霾退化残差，构建与输入场景相关的扩散初始状态，实现退化残差消除与高斯噪声去除的解耦。其次，基于退化残差预测所构建的扩散初始状态，结合原始图像的空间结构信息与清晰夜景文本提示，引导条件扩散恢复过程，实现残余雾霾去除与场景细节恢复，缓解生成内容失真。为进一步改善恢复图像的视觉质量，利用夜间照明分布先验进行自适应亮度校正，改善暗区域可见度并保持自然夜间光照。针对合成数据与真实夜间雾霾图像之间的分布差异，构建具有真实退化特征的配对训练数据集。在 RealNightHaze 和 NHRW 两个真实夜间雾霾数据集上的实验结果表明，本文方法在 8 项无参考图像质量评价指标上均取得最优结果，其中 BRISQUE 指标较最优对比方法分别降低 20.7% 和 30.1%。",
    "en": "Existing image dehazing methods exhibit limited generalization to real-world nighttime scenes due to complex non-uniform illumination, haze scattering, and low-light conditions. To address these challenges, this paper proposes a real-world nighttime image dehazing method based on degradation residual-guided diffusion. First, a latent-space degradation residual prediction module is designed to estimate and remove haze-induced degradation residuals at a fixed noise level, thereby constructing a scene-dependent diffusion initialization and decoupling degradation residual removal from Gaussian noise removal. Subsequently, initialized with the residual-based latent estimate after re-noising, a conditional diffusion restoration module incorporates spatial structural information from the input image and text prompts describing clear nighttime scenes to remove residual haze, restore scene details, and mitigate content distortions. To further improve the visual quality of the restored images, adaptive brightness correction is performed using nighttime illumination distribution priors to enhance visibility in dark regions while preserving natural nighttime illumination. To mitigate the distribution discrepancy between synthetic and real-world nighttime hazy images, a paired training dataset with realistic degradation characteristics is constructed. Experimental results on two real-world nighttime haze datasets, RealNightHaze and NHRW, demonstrate that the proposed method achieves the best performance across eight no-reference image quality metrics among the compared methods, reducing BRISQUE scores by 20.7% and 30.1%, respectively, compared with the best competing methods"
  },
  "bibtex": ""
};
