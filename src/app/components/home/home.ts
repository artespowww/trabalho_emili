import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
})
export class Home {
  erro: string = '';

  constructor(private router: Router) {}

  login(usuario: string, senha: string) {

    
    const usuarioCorreto = 'admin';
    const senhaCorreta = '1234';

    if (usuario === usuarioCorreto && senha === senhaCorreta) {
      this.router.navigate(['/inicio']); // 🔥 redireciona corretamente
    } else {
      this.erro = 'Usuário ou senha inválidos!';
    }
  }

  
}
