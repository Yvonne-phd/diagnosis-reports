// ParLD 精读批注 - 图表逻辑
(function () {
  var style = getComputedStyle(document.documentElement);
  var accent = style.getPropertyValue('--accent').trim();
  var warn = style.getPropertyValue('--warn').trim();
  var ink = style.getPropertyValue('--ink').trim();
  var muted = style.getPropertyValue('--muted').trim();
  var rule = style.getPropertyValue('--rule').trim();
  var surface = style.getPropertyValue('--surface').trim();
  var ok = style.getPropertyValue('--ok').trim();

  var commonText = { color: ink, fontFamily: 'InstrumentSans, PingFang SC, Microsoft YaHei, sans-serif' };

  // ---------- Chart 1: Table 1 复现（ACC 分组柱状图） ----------
  var el1 = document.getElementById('chart-table1');
  if (el1) {
    var chart1 = echarts.init(el1, null, { renderer: 'svg' });
    chart1.setOption({
      animation: false,
      color: [accent, warn],
      tooltip: {
        trigger: 'axis',
        appendToBody: true,
        axisPointer: { type: 'shadow' },
        textStyle: commonText
      },
      legend: {
        data: ['MathDial ACC（模拟学生）', 'CoMTA ACC（真实学生）'],
        top: 6,
        textStyle: { color: muted, fontSize: 12 }
      },
      grid: { left: 50, right: 24, top: 48, bottom: 60 },
      xAxis: {
        type: 'category',
        data: ['DKT', 'AKT', 'DKVMN', 'SAINT', 'SimpleKT', 'ParLD\n(GPT-4o)', 'ParLD\n(GPT-4.1)'],
        axisLabel: { color: muted, fontSize: 11, interval: 0 },
        axisLine: { lineStyle: { color: rule } },
        axisTick: { show: false }
      },
      yAxis: {
        type: 'value',
        name: 'ACC (%)',
        nameTextStyle: { color: muted, fontSize: 11 },
        min: 40,
        max: 75,
        axisLabel: { color: muted, fontSize: 11 },
        splitLine: { lineStyle: { color: rule } }
      },
      series: [
        {
          name: 'MathDial ACC（模拟学生）',
          type: 'bar',
          data: [58.72, 57.67, 55.15, 58.25, 56.70, 65.08, 68.72],
          barWidth: 18,
          itemStyle: {
            color: function (p) { return p.dataIndex >= 5 ? accent : accent + '99'; },
            borderRadius: [3, 3, 0, 0]
          },
          label: { show: true, position: 'top', color: ink, fontSize: 10, fontFamily: 'JetBrainsMono, monospace' }
        },
        {
          name: 'CoMTA ACC（真实学生）',
          type: 'bar',
          data: [51.88, 53.84, 52.31, 51.76, 44.58, 57.02, 57.26],
          barWidth: 18,
          itemStyle: {
            color: function (p) { return p.dataIndex >= 5 ? warn : warn + '99'; },
            borderRadius: [3, 3, 0, 0]
          },
          label: { show: true, position: 'top', color: ink, fontSize: 10, fontFamily: 'JetBrainsMono, monospace' }
        }
      ]
    });
    window.addEventListener('resize', function () { chart1.resize(); });
  }

  // ---------- Chart 2: 你的实现 vs ParLD 八维雷达 ----------
  var el2 = document.getElementById('chart-radar');
  if (el2) {
    var chart2 = echarts.init(el2, null, { renderer: 'svg' });
    var dims = [
      { name: '证据泛化', max: 5 },
      { name: '先验结构', max: 5 },
      { name: '时间建模细度', max: 5 },
      { name: '噪声建模', max: 5 },
      { name: '证据复用处理', max: 5 },
      { name: '评估严谨性', max: 5 },
      { name: '输出可解释', max: 5 },
      { name: '成本/延迟', max: 5 }
    ];
    chart2.setOption({
      animation: false,
      color: [accent, warn],
      tooltip: { appendToBody: true, textStyle: commonText },
      legend: {
        data: ['你的实现（规则链路）', 'ParLD（LLM 多智能体）'],
        top: 6,
        textStyle: { color: muted, fontSize: 12 }
      },
      radar: {
        indicator: dims,
        center: ['50%', '56%'],
        radius: '66%',
        axisName: { color: ink, fontSize: 12 },
        splitLine: { lineStyle: { color: rule } },
        splitArea: { areaStyle: { color: [surface, '#ffffff'] } },
        axisLine: { lineStyle: { color: rule } }
      },
      series: [{
        type: 'radar',
        data: [
          {
            name: '你的实现（规则链路）',
            value: [3, 2, 3, 5, 5, 2, 3, 5],
            itemStyle: { color: accent },
            lineStyle: { width: 2 },
            areaStyle: { color: accent + '33' }
          },
          {
            name: 'ParLD（LLM 多智能体）',
            value: [5, 5, 5, 2, 1, 4, 5, 1],
            itemStyle: { color: warn },
            lineStyle: { width: 2 },
            areaStyle: { color: warn + '33' }
          }
        ]
      }]
    });
    window.addEventListener('resize', function () { chart2.resize(); });
  }
})();
