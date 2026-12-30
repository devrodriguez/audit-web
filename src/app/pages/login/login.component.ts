import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, NgForm, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  public loginForm: FormGroup
  public submitting: boolean = false

  constructor(
    private readonly matSnackBar: MatSnackBar,
    private readonly authSrv: AuthService,
    private readonly router: Router,
    private readonly formBuilder: FormBuilder) { }

  ngOnInit(): void {
    this.loginForm = this.formBuilder.group({
      email: new FormControl('john.rodriguez.25@hotmail.com', [Validators.required, Validators.email]),
      password: new FormControl('Erudito.86', [Validators.required, Validators.minLength(3)])
    })
  }

  async onSubmit() {
    if (this.loginForm.valid && !this.submitting) {
      this.submitting = true
      try {
        await this.authSrv.signIn(this.loginForm.value)
        this.router.navigateByUrl('dashboard', { replaceUrl: true })
      } catch (err) {
        this.presentSnackBar('Correo electrónico o contraseña incorrectos')
        console.error(err)
      } finally {
        this.submitting = false
      }
    }
  }

  presentSnackBar(message: string) {
    this.matSnackBar.open(message, undefined, {
      duration: 3000
    });
  }
}
