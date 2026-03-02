import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ResidenceService } from '../Services/residence.service';

@Component({
  selector: 'app-update-res',
  templateUrl: './update-res.component.html'
})
export class UpdateResComponent implements OnInit {

  form!: FormGroup;
  id!: number;

  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private service: ResidenceService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.id = +this.route.snapshot.params['id'];

    this.form = this.fb.group({
      name: [''],
      address: [''],
      image: [''],
      status: ['']
    });

    this.service.getById(this.id)
      .subscribe(data => {
        this.form.patchValue(data);
      });
  }

  update() {
    this.service.update(this.id, this.form.value)
      .subscribe(() => {
        this.router.navigate(['/list-res']);
      });
  }
}
