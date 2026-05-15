import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, ExecuteQueryOptions, MutationRef, MutationPromise, DataConnectSettings } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;
export const dataConnectSettings: DataConnectSettings;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface AIInteraction_Key {
  id: UUIDString;
  __typename?: 'AIInteraction_Key';
}

export interface AddCommentToIdeaData {
  comment_insert: Comment_Key;
}

export interface AddCommentToIdeaVariables {
  ideaId: UUIDString;
  content: string;
}

export interface Collaboration_Key {
  userId: UUIDString;
  ideaId: UUIDString;
  __typename?: 'Collaboration_Key';
}

export interface Comment_Key {
  id: UUIDString;
  __typename?: 'Comment_Key';
}

export interface CreateIdeaData {
  idea_insert: Idea_Key;
}

export interface CreateIdeaVariables {
  title: string;
  description: string;
  isPublic: boolean;
  tags?: string[] | null;
  githubLink?: string | null;
  websiteLink?: string | null;
}

export interface GetIdeaByIdData {
  idea?: {
    id: UUIDString;
    title: string;
    description: string;
    isPublic: boolean;
    createdAt: TimestampString;
    updatedAt: TimestampString;
    aiFeedback?: string | null;
    tags?: string[] | null;
    githubLink?: string | null;
    websiteLink?: string | null;
    author?: {
      id: UUIDString;
      displayName: string;
      email: string;
    } & User_Key;
  } & Idea_Key;
}

export interface GetIdeaByIdVariables {
  id: UUIDString;
}

export interface Idea_Key {
  id: UUIDString;
  __typename?: 'Idea_Key';
}

export interface ListPublicIdeasData {
  ideas: ({
    id: UUIDString;
    title: string;
    description: string;
    tags?: string[] | null;
    author?: {
      displayName: string;
    };
  } & Idea_Key)[];
}

export interface User_Key {
  id: UUIDString;
  __typename?: 'User_Key';
}

interface GetIdeaByIdRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetIdeaByIdVariables): QueryRef<GetIdeaByIdData, GetIdeaByIdVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetIdeaByIdVariables): QueryRef<GetIdeaByIdData, GetIdeaByIdVariables>;
  operationName: string;
}
export const getIdeaByIdRef: GetIdeaByIdRef;

export function getIdeaById(vars: GetIdeaByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetIdeaByIdData, GetIdeaByIdVariables>;
export function getIdeaById(dc: DataConnect, vars: GetIdeaByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetIdeaByIdData, GetIdeaByIdVariables>;

interface CreateIdeaRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateIdeaVariables): MutationRef<CreateIdeaData, CreateIdeaVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateIdeaVariables): MutationRef<CreateIdeaData, CreateIdeaVariables>;
  operationName: string;
}
export const createIdeaRef: CreateIdeaRef;

export function createIdea(vars: CreateIdeaVariables): MutationPromise<CreateIdeaData, CreateIdeaVariables>;
export function createIdea(dc: DataConnect, vars: CreateIdeaVariables): MutationPromise<CreateIdeaData, CreateIdeaVariables>;

interface ListPublicIdeasRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListPublicIdeasData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListPublicIdeasData, undefined>;
  operationName: string;
}
export const listPublicIdeasRef: ListPublicIdeasRef;

export function listPublicIdeas(options?: ExecuteQueryOptions): QueryPromise<ListPublicIdeasData, undefined>;
export function listPublicIdeas(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListPublicIdeasData, undefined>;

interface AddCommentToIdeaRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: AddCommentToIdeaVariables): MutationRef<AddCommentToIdeaData, AddCommentToIdeaVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: AddCommentToIdeaVariables): MutationRef<AddCommentToIdeaData, AddCommentToIdeaVariables>;
  operationName: string;
}
export const addCommentToIdeaRef: AddCommentToIdeaRef;

export function addCommentToIdea(vars: AddCommentToIdeaVariables): MutationPromise<AddCommentToIdeaData, AddCommentToIdeaVariables>;
export function addCommentToIdea(dc: DataConnect, vars: AddCommentToIdeaVariables): MutationPromise<AddCommentToIdeaData, AddCommentToIdeaVariables>;

