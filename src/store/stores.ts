import { UnitStore } from 'store/unit-store';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class RedUnitStore extends UnitStore { }
@Injectable({ providedIn: 'root' })
export class BlueUnitStore extends UnitStore { }
