import { GetIdeaByIdData, GetIdeaByIdVariables, CreateIdeaData, CreateIdeaVariables, ListPublicIdeasData, AddCommentToIdeaData, AddCommentToIdeaVariables } from '../';
import { UseDataConnectQueryResult, useDataConnectQueryOptions, UseDataConnectMutationResult, useDataConnectMutationOptions} from '@tanstack-query-firebase/react/data-connect';
import { UseQueryResult, UseMutationResult} from '@tanstack/react-query';
import { DataConnect } from 'firebase/data-connect';
import { FirebaseError } from 'firebase/app';


export function useGetIdeaById(vars: GetIdeaByIdVariables, options?: useDataConnectQueryOptions<GetIdeaByIdData>): UseDataConnectQueryResult<GetIdeaByIdData, GetIdeaByIdVariables>;
export function useGetIdeaById(dc: DataConnect, vars: GetIdeaByIdVariables, options?: useDataConnectQueryOptions<GetIdeaByIdData>): UseDataConnectQueryResult<GetIdeaByIdData, GetIdeaByIdVariables>;

export function useCreateIdea(options?: useDataConnectMutationOptions<CreateIdeaData, FirebaseError, CreateIdeaVariables>): UseDataConnectMutationResult<CreateIdeaData, CreateIdeaVariables>;
export function useCreateIdea(dc: DataConnect, options?: useDataConnectMutationOptions<CreateIdeaData, FirebaseError, CreateIdeaVariables>): UseDataConnectMutationResult<CreateIdeaData, CreateIdeaVariables>;

export function useListPublicIdeas(options?: useDataConnectQueryOptions<ListPublicIdeasData>): UseDataConnectQueryResult<ListPublicIdeasData, undefined>;
export function useListPublicIdeas(dc: DataConnect, options?: useDataConnectQueryOptions<ListPublicIdeasData>): UseDataConnectQueryResult<ListPublicIdeasData, undefined>;

export function useAddCommentToIdea(options?: useDataConnectMutationOptions<AddCommentToIdeaData, FirebaseError, AddCommentToIdeaVariables>): UseDataConnectMutationResult<AddCommentToIdeaData, AddCommentToIdeaVariables>;
export function useAddCommentToIdea(dc: DataConnect, options?: useDataConnectMutationOptions<AddCommentToIdeaData, FirebaseError, AddCommentToIdeaVariables>): UseDataConnectMutationResult<AddCommentToIdeaData, AddCommentToIdeaVariables>;
