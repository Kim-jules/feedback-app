import { gql } from "@apollo/client";

// =======================
// USER AUTHENTICATION
// =======================
export const REGISTER_USER = gql`
  mutation register($username: String!, $email: String!, $password: String!) {
    register(username: $username, email: $email, password: $password) {
      token
      user {
        id
        username
        email
      }
    }
  }
`;

export const LOGIN_USER = gql`
  mutation login($email: String!, $password: String!) {
    login(email: $email, password: $password) {
      token
      user {
        id
        username
        email
      }
    }
  }
`;

// =======================
// POSTS
// =======================
export const CREATE_POST = gql`
  mutation createPost(
    $title: String!
    $category: Category!
    $description: String
    $mediaType: MediaType
    $mediaUrl: String
  ) {
    createPost(
      title: $title
      category: $category
      description: $description
      mediaType: $mediaType
      mediaUrl: $mediaUrl
    ) {
      id
      title
      category
      author {
        id
        username
      }
    }
  }
`;

export const DELETE_POST = gql`
  mutation deletePost($id: ID!) {
    deletePost(id: $id)
  }
`;

// =======================
// COMMENTS
// =======================
export const ADD_COMMENT = gql`
  mutation addComment($postId: ID!, $text: String!) {
    addComment(postId: $postId, text: $text) {
      id
      text
      author {
        id
        username
      }
    }
  }
`;

export const DELETE_COMMENT = gql`
  mutation deleteComment($id: ID!) {
    deleteComment(id: $id)
  }
`;

// =======================
// REPLIES
// =======================
export const ADD_REPLY = gql`
  mutation addReply($commentId: ID!, $text: String!) {
    addReply(commentId: $commentId, text: $text) {
      id
      text
      author {
        id
        username
      }
    }
  }
`;

export const DELETE_REPLY = gql`
  mutation deleteReply($id: ID!) {
    deleteReply(id: $id)
  }
`;

// =======================
// VOTING
// =======================

// Posts
export const UPVOTE_POST = gql`
  mutation upvotePost($id: ID!) {
    upvotePost(id: $id) {
      id
      upvotes {
        id
      }
      downvotes {
        id
      }
    }
  }
`;

export const DOWNVOTE_POST = gql`
  mutation downvotePost($id: ID!) {
    downvotePost(id: $id) {
      id
      upvotes {
        id
      }
      downvotes {
        id
      }
    }
  }
`;

// Comments
export const UPVOTE_COMMENT = gql`
  mutation upvoteComment($id: ID!) {
    upvoteComment(id: $id) {
      id
      upvotes {
        id
      }
      downvotes {
        id
      }
    }
  }
`;

export const DOWNVOTE_COMMENT = gql`
  mutation downvoteComment($id: ID!) {
    downvoteComment(id: $id) {
      id
      upvotes {
        id
      }
      downvotes {
        id
      }
    }
  }
`;

// Replies
export const UPVOTE_REPLY = gql`
  mutation upvoteReply($id: ID!) {
    upvoteReply(id: $id) {
      id
      upvotes {
        id
      }
      downvotes {
        id
      }
    }
  }
`;

export const DOWNVOTE_REPLY = gql`
  mutation downvoteReply($id: ID!) {
    downvoteReply(id: $id) {
      id
      upvotes {
        id
      }
      downvotes {
        id
      }
    }
  }
`;
