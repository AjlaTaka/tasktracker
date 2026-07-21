using { tasktracker } from '../db/schema';

service TrackerService {
  @requires: 'authenticated-user'
  entity Projects  as projection on tasktracker.Projects;

  @requires: 'authenticated-user'
  entity Tasks      as projection on tasktracker.Tasks;

  @restrict: [
    { grant: ['READ'], to: 'viewer' },
    { grant: '*', to: 'admin' }
  ]
  entity Assignees as projection on tasktracker.Assignees;
}