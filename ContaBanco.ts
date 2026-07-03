class ContaBanco {
    public numConta: number;
    protected tipo: "CC" | "CP" | null;
    private dono: string;
    private saldo: number;
    private ativa: boolean;
    
    constructor(numConta: number, dono: string) {
        this.numConta = numConta;
        this.dono = dono;
        this.saldo = 0;
        this.ativa = false;
        this.tipo = null;
    };
    
    public abrirConta(tipo: "CC" | "CP") {
        if (this.ativa) {
            console.log("Conta ja aberta!")
            return
        };

        this.tipo = tipo;
        this.ativa = true;

        if (tipo === "CC") {
            this.saldo = 50
        } else if (tipo === "CP") {
            this.saldo = 150
        };
    };

    public fecharConta() {
        if (this.saldo !== 0) {
            console.log("Conta precisa estar com saldo 0 para ser fechada")
            return
        };
        
        this.ativa = false;
    };

    public sacar(valor: number) {

        if (!this.ativa) {
            console.log("Conta fechada!")
            return
        };


        if (this.saldo < valor) {
            console.log(`Erro ao fazer transferência, saldo insuficiente! (saldo: ${this.saldo})`)
            return
        }; 

        this.saldo -= valor;
        console.log(`Saque realizado! (saldo: ${this.saldo})`);
    };

    public depositar(valor: number) {
        if (!this.ativa) {
            console.log("Conta fechada!")
            return
        };

        this.saldo += valor;
        console.log(`Deposito realizado! (saldo: ${this.saldo})`);
    };

    public pagarMensal() {
        if (!this.ativa) {
            console.log("Conta fechada!")
            return
        };
        
        const valor = this.tipo === "CC" ? 12 : 20;

        if (this.saldo < valor) {
            console.log("Saldo insuficiente para pagar a mensalidade!")
            return
        };

        this.saldo -= valor;
        console.log(`Mensalidade paga com sucesso! (saldo: ${this.saldo})`);
    };




    public getNumConta() {
        return this.numConta;
    };

    public setNumConta(num: number) {
        this.numConta = num;
    };

    public getTipo() {
        return this.tipo;
    };

    public setTipo(tipo: "CC" | "CP") {
        this.tipo = tipo;
    };

    public getDono() {
        return this.dono;
    };

    public setDono(nome: string) {
        this.dono = nome;
    };

    public getSaldo() {
        return this.saldo; 
    };
};