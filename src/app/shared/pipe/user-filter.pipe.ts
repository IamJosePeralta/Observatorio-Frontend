import { Pipe, PipeTransform } from '@angular/core';
import { IUserDetalles } from '../../core/models/User.model';

@Pipe({
  name: 'userFilter'
})
export class UserFilterPipe implements PipeTransform {
  transform(users: IUserDetalles[], searchText: string): IUserDetalles[] {
    if (!users || !searchText) return users;
    searchText = searchText.toLowerCase();
    return users.filter(user =>
      user.name.toLowerCase().includes(searchText) ||
      user.lastName.toLowerCase().includes(searchText) ||
      user.email.toLowerCase().includes(searchText)
    );
  }
}
