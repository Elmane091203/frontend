import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AppService } from 'src/app/app.service';
import { CommonModule } from '@angular/common';
import { Sujet } from 'src/app/Sujet';

@Component({
  selector: 'app-ajout-sujet',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './ajout-sujet.component.html',
  styleUrls: ['./ajout-sujet.component.css']
})
export class AjoutSujetComponent implements OnInit {
  constructor(private service: AppService, private router: Router) {}
  data: Partial<Sujet> | null = null;

  form = new FormGroup({
    nom: new FormControl('', [Validators.required]),
  });
  ngOnInit(): void {}
  submit() {
    this.data = this.form.value;
    console.log(this.data);

    this.service.ajoutS(this.data).subscribe({
      next: (data) => {
        console.log(data);
        this.router.navigate(['/sujets']);
      },
      error: (error) => {
        console.error('Erreur lors de l\'ajout du sujet:', error);
        alert('Erreur lors de l\'ajout du sujet. Veuillez réessayer.');
      }
    });
  }
}
