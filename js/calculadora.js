(() => {
  const el = id => document.getElementById(id)
  const money = n => n.toLocaleString('pt-BR', {style:'currency', currency:'BRL'})
  const percent = n => n.toLocaleString('pt-BR', {maximumFractionDigits:2}) + '%'
  function read(id) {
    const input = el(id)
    const raw = input.value.trim()
    if (!raw && !input.required) return 0
    if (/^\d+\.\d{1,2}$/.test(raw)) return Number(raw)
    if (!/^(?:\d+|\d{1,3}(?:\.\d{3})+)(?:,\d{1,2})?$/.test(raw)) return NaN
    return Number(raw.replaceAll('.', '').replace(',', '.'))
  }

  function update() {
    const values = ['cost','extra','rate','markup','local','federal','current'].map(read)
    const [cost,extra,rate,markup,local,federal,current] = values
    const base = cost * (1 + rate/100) + extra
    const profit = base * markup/100
    const amount = base + profit
    let error = ''
    if (!values.every(Number.isFinite)) error = 'Preencha os campos obrigatórios com valores positivos ou zero. Use até duas casas decimais.'
    else if (!base) error = 'Informe um custo total maior que zero.'
    else if (local + federal >= 100) error = 'A soma dos tributos atuais deve ficar abaixo de 100%.'
    else if (amount / (1-(local+federal)/100) > 1e12 || current > 1e12) error = 'Use valores menores ou calcule por unidade.'
    el('warning').textContent = error
    el('results').hidden = el('forecast').hidden = Boolean(error)
    if (error) return

    const selected = Number(el('year').value)
    const scenario = Number(el('scenario').value)
    const rows = []
    const csv = ['Ano;IBS + CBS (%);Preço cheio (R$);Após crédito (R$)']
    for (let year=2026; year<=2033; year++) {
      const share = year === 2033 ? 1 : Math.max(0,year-2028)/10
      const old = local*(1-share) + (year===2026 ? federal : 0)
      const vat = year===2026 ? 0 : scenario*(8.5 + 18.5*share)/27
      const net = amount/(1-old/100)
      const tax = amount*vat/100
      const total = net + tax
      const active = year === selected
      if (active) {
        el('caption').textContent = 'Preço de venda em ' + year
        for (const [id,value] of Object.entries({base,profit,legacy:net-amount,tax,total,net})) {
          el(id).textContent = money(value)
        }
        el('change').textContent = current ? 'Variação sobre o preço atual • ' + percent((total/current-1)*100) : ''
      }
      rows.push(`<tr class="${active?'active':''}"><th scope="row">${year}</th><td>${percent(vat)}</td><td>${money(total)}</td><td>${money(net)}</td></tr>`)
      csv.push([year,...[vat,total,net].map(n=>n.toFixed(2).replace('.',','))].join(';'))
    }
    el('rows').innerHTML = rows.join('')
    el('download').onclick = () => {
      const link = document.createElement('a')
      link.href = URL.createObjectURL(new Blob(['\uFEFF'+csv.join('\r\n')],{type:'text/csv;charset=utf-8'}))
      link.download = 'gades-precos-'+scenario+'.csv'
      link.click()
      setTimeout(()=>URL.revokeObjectURL(link.href),1000)
    }
  }
  el('pricing').addEventListener('input',update)
  el('pricing').addEventListener('submit',event=>event.preventDefault())
  el('pricing').addEventListener('reset',()=>setTimeout(update,0))
  update()
})()
