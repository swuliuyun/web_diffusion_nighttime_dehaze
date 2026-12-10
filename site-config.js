window.projectConfig = {
  "githubUrl": "https://github.com/swuliuyun/diffdehaze_code",
  "paperUrl": "",
  "authors": [
    {
      "zh": "作者1",
      "en": "English name 1",
      "affiliations": [
        1
      ]
    },
    {
      "zh": "作者2",
      "en": "English name 2",
      "affiliations": [
        1
      ]
    },
    {
      "zh": "作者3",
      "en": "English name 3",
      "affiliations": [
        2
      ]
    }
  ],
  "affiliations": [
    {
      "zh": "机构1",
      "en": "机构英文1"
    },
    {
      "zh": "机构2",
      "en": "机构英文2"
    }
  ],
  "venue": {
    "zh": "",
    "en": ""
  },
  "abstract": {
    "zh": "  真实夜间雾霾场景中复杂的非均匀光照、雾霾散射及低照度退化，限制了现有图像去雾方法的泛化能力。针对上述问题，本文提出一种基于扩散模型的真实夜间图像去雾方法。首先，设计潜空间残差预测模块，通过估计并消除雾霾退化残差，构建与输入场景相关的扩散初始状态，实现退化残差消除与高斯噪声去除的解耦，缓解生成内容失真。其次，结合原始图像的空间结构信息与清晰夜景文本提示，构建条件扩散恢复模块，实现残余雾霾去除与场景细节恢复。随后，提出基于夜间照明分布先验的自适应亮度校正模块，改善暗区域可见度并保持自然夜间光照。针对合成数据与真实夜间雾霾图像之间的分布差异，构建具有真实退化特征的配对训练数据集。在 RealNightHaze 和 NHRW 两个真实夜间雾霾数据集上的实验结果表明，本文方法在 8 项无参考图像质量评价指标上均取得最优结果，其中 BRISQUE 指标较最优对比方法分别降低 20.7%和 30.1%。",
    "en": "  Existing image dehazing methods exhibit limited generalization to real-world nighttime scenes due to complex non-uniform illumination, haze scattering, and low-light conditions. To address these challenges, this paper proposes a diffusion-based method for real-world nighttime image dehazing. First, a latent-space residual prediction module is designed to estimate and remove haze-induced degradation residuals, providing an input-dependent initialization for the subsequent diffusion process. By decoupling degradation residual removal from Gaussian noise removal, this module mitigates content distortions during image generation. Second, a conditional diffusion restoration module incorporates spatial structural information from the input image and text prompts describing clear nighttime scenes to remove residual haze and restore scene details. Third, an adaptive brightness correction module guided by nighttime illumination distribution priors enhances the visibility of dark regions while preserving natural nighttime illumination. Furthermore, a paired training dataset is constructed to reduce the distribution gap between synthetic and real-world nighttime hazy images. Experiments on two real-world nighttime dehazing datasets, RealNightHaze and NHRW, demonstrate that the proposed method achieves the best performance across all eight no-reference image quality assessment metrics. Specifically, it reduces BRISQUE scores by 20.7% and 30.1% on RealNightHaze and NHRW, respectively, compared with the best-performing competing methods."
  },
  "bibtex": ""
};
