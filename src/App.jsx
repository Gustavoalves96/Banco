import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import './App.css'

function App() {
  const [resultado, setResultado] = useState("")
  const { register, handleSubmit, reset, setFocus, formState: { errors } } = useForm()

  useEffect(() => {
    setFocus('nome')
  }, [])

  const moeda = (valor) =>
    Number(valor).toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    })

  const avaliarEmprestimo = (dados) => {
    const salario = Number(dados.salario)
    const possuiDividaAtiva = dados.dividaAtiva === 'sim'
    const clienteMenos5Anos = dados.tempoBanco === 'menos5'
    const clienteAcima10Anos = dados.tempoBanco === 'acima10'
    const possuiCasaApto = Boolean(dados.casaApto)
    const possuiVeiculo = Boolean(dados.veiculo)

    if (possuiDividaAtiva && clienteMenos5Anos && !possuiCasaApto && !possuiVeiculo) {
      setResultado({
        tipo: 'negado',
        titulo: 'Empréstimo Não Autorizado',
        mensagem: `Estimado(a) ${dados.nome}, no momento sua solicitação não pode ser aprovada.`,
        imagem: '/negado.png',
      })
      return
    }

    if (!possuiDividaAtiva && clienteAcima10Anos && possuiCasaApto && possuiVeiculo) {
      const valorPreAprovado = salario * 6
      const totalComAcrescimo = valorPreAprovado * 1.2

      setResultado({
        tipo: 'aprovado',
        titulo: 'Empréstimo Pré-Aprovado',
        mensagem: `Estimado(a) ${dados.nome}, você possui pré-aprovação de ${moeda(valorPreAprovado)}.`,
        detalhe: `Parcelamento com 20% de acréscimo: ${moeda(totalComAcrescimo)}.`,
        imagem: '/aprovado.jpg',
      })
      return
    }

    const valorPossivel = salario * 3

    setResultado({
      tipo: 'gerente',
      titulo: 'Análise com Gerente',
      mensagem: `Estimado(a) ${dados.nome}: Venha conversar com nosso gerente! Empréstimo possível de ${moeda(valorPossivel)}.`,
      imagem: '/gerente_edecio.jpg',
    })
  }

  const limparDados = () => {
    reset()
    setResultado("")
    setFocus('nome')
  }

  return (
    <main className="container">
      <header className="brand">
        <img src="/logo.webp" alt="Logo Banco Master" className="brand-logo" />
        <h1>Banco Master</h1>
      </header>
      <p className="subtitle">Simulador de avaliação de empréstimo</p>

      <form className="card" onSubmit={handleSubmit(avaliarEmprestimo)} onReset={limparDados}>
        <p>
          <label htmlFor="nome">Nome do cliente:</label>
          <input
            id="nome"
            type="text"
            placeholder="Digite seu nome"
            {...register('nome', { required: true })}
            aria-invalid={errors.nome ? 'true' : 'false'}
          />
        </p>
        {errors.nome?.type === 'required' && <p className="error">Informe o nome do cliente.</p>}

        <p>
          <label htmlFor="salario">Salário (R$):</label>
          <input
            id="salario"
            type="number"
            min="0"
            step="0.01"
            placeholder="Ex.: 3500"
            {...register('salario')}
            required
          />
        </p>

        <p className="group-title">Cliente do Banco:</p>
        <p className="inline-option">
          <input
            type="radio"
            value="menos5"
            {...register('tempoBanco', { required: true })}
          />
          Menos que 5 anos
        </p>
        <p className="inline-option">
          <input type="radio" value="entre5e10" {...register('tempoBanco')} />
          Entre 5 e 10 anos
        </p>
        <p className="inline-option">
          <input type="radio" value="acima10" {...register('tempoBanco')} />
          Acima de 10 anos
        </p>
        {errors.tempoBanco?.type === 'required' && (
          <p className="error">Selecione o tempo de cliente do banco.</p>
        )}

        <p>
          <label htmlFor="dividaAtiva">Possui dívida ativa?</label>
          <select id="dividaAtiva" {...register('dividaAtiva', { required: true })}>
            <option value="">Selecione...</option>
            <option value="sim">Sim</option>
            <option value="nao">Não</option>
          </select>
        </p>
        {errors.dividaAtiva?.type === 'required' && (
          <p className="error">Selecione se possui dívida ativa.</p>
        )}

        <p className="group-title">Bens em seu nome:</p>
        <p className="inline-option">
          <input type="checkbox" {...register('casaApto')} />
          Casa/Apto
        </p>
        <p className="inline-option">
          <input type="checkbox" {...register('veiculo')} />
          Veículo
        </p>

        <div className="actions">
          <input type="submit" value="Verificar Empréstimo" />
          <input type="reset" value="Limpar Dados" className="secondary" />
        </div>
      </form>

      {resultado && (
        <section className={`resultado ${resultado.tipo}`}>
          <img src={resultado.imagem} alt={resultado.titulo} />
          <div>
            <h2>{resultado.titulo}</h2>
            <p>{resultado.mensagem}</p>
            {resultado.detalhe && <p>{resultado.detalhe}</p>}
          </div>
        </section>
      )}
    </main>
  )
}

export default App
