<template>
  <div class="board">
    <div class="container">
      <div class="title">
        <h1>Tandyr</h1>
      </div>
    </div>
    <div class="container2">
      <div class="box">
        <div class="item">方块1</div>
        <div class="item">方块2</div>
        <div class="item">方块3</div>
        <div class="item">方块4</div>
        <div class="item">方块5</div>
        <div class="item">方块6</div>
      </div>
    </div>
    <div class="container3"></div>
  </div>
</template>

<style scoped lang="less">
  // 毛玻璃效果复用
  .glass-mixin() {
    /* 半透底色 */
    background: rgba(255, 255, 255, 0.08);
    /* 毛玻璃模糊 */
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px); /* Safari兼容 */
    border: 1px solid rgba(255, 255, 255, 0.15);
    border-radius: 16px;
    box-shadow: 0 8px 32px rgba(0,0,0,0.3);
    color: #fff;
    transition: all 0.3s ease;
  }

  .container {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    background: linear-gradient(45deg, #000000, #180b5f, #18126e);
    height: 100vh;
    width: 100%;
    .title{
      position: absolute;

      display: grid;
      place-items: center;
      width: 320px;
      padding: 24px;

      .glass-mixin();

      &:hover {
        transform: scale(1.1);
      }
    }
  }

  .container2{
    position: relative;
    display: flex;
    flex-wrap: wrap; /* 关键：溢出自动换行 */
    justify-content: center;
    align-items: center;

    gap: 16px; // gap移到flex容器

    background: #0189ff;
    height: 100vh;
    width: 100%;

    .box{

      padding: 16px;

      display: grid;
      place-items: center;

      background: rgba(0, 0, 0, 0.8);
      
      height: 90%;
      width: 90%;

      .item {
        background: rgba(0, 255, 55);
        height:140px;
        width: 200px;
        color:#ff0000;

        display:grid;
        place-items:center;
        font-size:18px;
      }
    }
  }


  /* ========== 媒体查询 响应式断点 ========== */
  /* 大屏 >=1024px：一行4列 */
  @media (min-width:800px) {
    .box {
      grid-template-columns: repeat(4, 1fr);
    }
  }

  /* 中屏 768px ~1023px：一行3列 */
  @media (min-width:600px) and (max-width:1023px) {
    .box {
      grid-template-columns: repeat(3, 1fr);
    }
  }

  /* 小屏 480px ~767px：一行2列 */
  @media (min-width:400px) and (max-width:767px) {
    .box {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  /* 手机 <480px：一行1列 */
  @media (max-width:200px) {
    .box {
      grid-template-columns: repeat(1, 1fr);
    }
  }
</style>