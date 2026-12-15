// Uses the engineer's existing GitHub CLI session. No tokens in files or CI.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const [repo, issue, project, status, file, mode] = process.argv.slice(2);
const stages = ['Backlog','Ready','In Progress','Blocked','In Review','Changes Requested','Integrated','In Testing','Done'];
if (!['docs','api','mobile','web'].includes(repo) || ![issue, project].every(n => /^[1-9]\d*$/.test(n)) ||
    !stages.includes(status) || !file || (mode && mode !== '--publish')) {
  throw Error('Usage: node scripts/issue-update.mjs <repo> <issue> <project> "<status>" <message.md> [--publish]');
}
const body = readFileSync(file, 'utf8').trim();
if (!body || !/\bAI-\d{4}-\d{4}\b/.test(body)) throw Error('Include a private audit ID in the update');
function graphql(query, variables) {
  return JSON.parse(execFileSync('gh', ['api','graphql','--input','-'], {
    input: JSON.stringify({query,variables}), encoding: 'utf8'
  })).data;
}
const { repository, organization } = graphql(`query($repo:String!, $issue:Int!, $project:Int!) {
  repository(owner:"Gym-One-Fitness",name:$repo) {
    issue(number:$issue) {id url state body projectItems(first:50){nodes{id project{id}}}
      comments(last:20){nodes{body}}}
  }
  organization(login:"Gym-One-Fitness"){projectV2(number:$project){
    id field(name:"Status"){...on ProjectV2SingleSelectField{id options{id name}}}
  }}
}`,{repo:'gym-one-fitness-'+repo, issue:Number(issue), project:Number(project)});
const ticket = repository.issue;
const board = organization.projectV2;
const card = ticket?.projectItems.nodes.find(item => item.project.id === board?.id);
const option = board?.field.options.find(item => item.name === status);
const audit = body.match(/\bAI-\d{4}-\d{4}\b/)[0];
if (!ticket || ticket.state !== 'OPEN' || !card || !option || !ticket.body.includes(audit)) {
  throw Error('Verify issue, open state, audit ID, project membership and Status options');
}
const duplicate = ticket.comments.nodes.some(c => c.body.trim() === body);
console.log(ticket.url, 'project', project, '→', status, duplicate ? 'existing comment' : 'new comment');
if (mode === '--publish') {
  const update = {projectId:board.id,itemId:card.id,fieldId:board.field.id,value:{singleSelectOptionId:option.id}};
  if (!duplicate) {
    graphql('mutation($input:AddCommentInput!){addComment(input:$input){commentEdge{node{id}}}}',
      {input:{subjectId:ticket.id,body}});
  }
  graphql('mutation($input:UpdateProjectV2ItemFieldValueInput!){updateProjectV2ItemFieldValue(input:$input){projectV2Item{id}}}', {input:update});
  console.log('Published');
}
