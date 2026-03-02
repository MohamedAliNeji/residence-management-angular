import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ResidenceService } from '../Services/residence.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-res',
  templateUrl: './add-res.component.html'
})
export class AddResComponent {

  resForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private service: ResidenceService,
    private router: Router
  ) {
    this.resForm = this.fb.group({
      name: ['', Validators.required],
      address: ['', Validators.required],
      image: ['', Validators.required],
      status: ['', Validators.required]
    });
  }

  submit() {
    if (this.resForm.valid) {
      this.service.create(this.resForm.value)
        .subscribe(() => {
          this.router.navigate(['/list-res']);
        });
    }
  }
}
