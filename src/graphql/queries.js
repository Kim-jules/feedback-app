import { gql } from "@apollo/client";

export const GET_ME = gql`
  query {
    me {
      id
      username
      email
    }
  }
`;

export const GET_POSTS = gql`
  query {
    posts {
      id
      title
      category
      author {
        id
        username
      }
      upvotes {
        id
      }
      downvotes {
        id
      }
    }
  }
`;

export const GET_COMMENTS = gql`
  query comments($postId: ID!) {
    comments(postId: $postId) {
      id
      text
      author {
        id
        username
      }
      upvotes {
        id
      }
      downvotes {
        id
      }
    }
  }
`;

export const GET_REPLIES = gql`
  query replies($commentId: ID!) {
    replies(commentId: $commentId) {
      id
      text
      author {
        id
        username
      }
      upvotes {
        id
      }
      downvotes {
        id
      }
    }
  }
`;
