import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ResidenceService } from '../Services/residence.service';
import { Residence } from '../models/residence.model';

@Component({
  selector: 'app-details-res',
  templateUrl: './details-res.component.html',
  styleUrls: ['./details-res.component.css']
})
export class DetailsResComponent implements OnInit {

  residence!: Residence;
  id!: number;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private residenceService: ResidenceService
  ) { }

  ngOnInit(): void {
    this.id = +this.route.snapshot.params['id'];
    this.residenceService.getById(this.id)
      .subscribe(data => {
        this.residence = data;
      });
  }

  deleteResidence() {
    if (confirm('Delete this residence?')) {
      this.residenceService.delete(this.id)
        .subscribe(() => {
          this.router.navigate(['/list-res']);
        });
    }
  }
}
